export function validateInput(input) {
    if (typeof input !== 'string' || input.trim() === '') {
        return { ok: false, why: 'Input must be a non-empty string.' };
    }
    return { ok: true, value: input };
}

export function recordSubmission(input) {
    const validationResult = validateInput(input);
    if (!validationResult.ok) {
        return validationResult;
    }
    // Simulate saving to a database or file
    console.log(`Recorded submission: ${input}`);
    return { ok: true, value: input };
}

export function displayCard(submission) {
    return `<div class="fallkard">
                <h1>Player Response</h1>
                <p>${submission}</p>
            </div>`;
}
