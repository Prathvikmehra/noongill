// This file guesses which problem issue matches what the person typed, using keyword groups from content.
// It uses only plain JavaScript and regular expressions, with no React Native imports.
// It exports guessIssue(text, keywordGroups) for the Fix home screen to route to New Case.

const REGEX_SPECIAL = /[.*+?^${}()|[\]\\]/g;

function isAscii(word) {
  for (let i = 0; i < word.length; i += 1) {
    if (word.charCodeAt(i) > 127) return false;
  }
  return true;
}

function escapeRegex(word) {
  return word.replace(REGEX_SPECIAL, '\\$&');
}

function matchesWord(text, word) {
  if (!isAscii(word)) return text.includes(word);
  // Lookarounds enforce word boundaries so 'otp' skips 'hotpot' and 'atm' skips 'treatment'.
  const pattern = new RegExp(`(?<![a-z0-9])${escapeRegex(word)}(?![a-z0-9])`);
  return pattern.test(text);
}

// Normalises user input and scores each issue against keyword groups loaded from content.
export function guessIssue(text, keywordGroups) {
  const clean = typeof text === 'string' ? text.trim().toLowerCase() : '';
  if (!clean || !Array.isArray(keywordGroups) || keywordGroups.length === 0) {
    return { issue: null, candidates: [], matched: [] };
  }

  const counts = {};
  const matched = [];
  let strongFraud = false;
  let weakFraud = false;

  for (const group of keywordGroups) {
    if (!group || !group.issue || !Array.isArray(group.words)) continue;
    for (const rawWord of group.words) {
      const word = String(rawWord || '')
        .trim()
        .toLowerCase();
      if (!word || !matchesWord(clean, word)) continue;

      counts[group.issue] = (counts[group.issue] || 0) + 1;
      if (!matched.includes(word)) matched.push(word);

      if (group.issue === 'fraud') {
        if (group.strength === 'strong') strongFraud = true;
        else weakFraud = true;
      }
    }
  }

  if (strongFraud) {
    return { issue: 'fraud', candidates: ['fraud'], matched };
  }

  const ranked = Object.keys(counts)
    .map((issue) => ({ issue, count: counts[issue] }))
    .sort((a, b) => b.count - a.count);

  if (ranked.length === 0) return { issue: null, candidates: [], matched };
  if (ranked.length === 1) {
    // Weak fraud words alone can be routine bank debits or fraud, so offer both calmly.
    if (ranked[0].issue === 'fraud' && weakFraud) {
      return { issue: null, candidates: ['bank', 'fraud'], matched };
    }
    return { issue: ranked[0].issue, candidates: [ranked[0].issue], matched };
  }

  if (weakFraud) {
    const other = ranked.find((item) => item.issue !== 'fraud');
    if (other) {
      return { issue: null, candidates: [other.issue, 'fraud'], matched };
    }
  }

  const [first, second] = ranked;
  if (first.count > second.count) {
    return {
      issue: first.issue,
      candidates: [first.issue, second.issue],
      matched,
    };
  }
  return { issue: null, candidates: [first.issue, second.issue], matched };
}
