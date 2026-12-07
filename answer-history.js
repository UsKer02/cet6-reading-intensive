const unsavedChoices = new Map();

function choiceKey(scope, number) {
  return `cet6-answer-v1:${scope}:${number}`;
}

export function getChoice(scope, number) {
  const key = choiceKey(scope, number);
  if (unsavedChoices.has(key)) return unsavedChoices.get(key);
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveChoice(scope, number, option) {
  const key = choiceKey(scope, number);
  try {
    localStorage.setItem(key, option);
    unsavedChoices.delete(key);
  } catch {
    unsavedChoices.set(key, option);
  }
}
