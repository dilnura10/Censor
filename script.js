function censor() {
    const text = document.getElementById('text').value;
    const word = document.getElementById('word').value;
    const result = text.split(word).join('***');
    document.getElementById('result').textContent = result;
}