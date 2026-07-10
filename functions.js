export function capitalize(string) {
    return string[0].toUpperCase() + string.slice(1).toLowerCase()
}

export function reverseString(string) {
    const revArr = [];
    for (let letter of string){
        revArr.push(letter)
    }
    return revArr.reverse().join('');
}

export let calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    divide: (a, b) => a / b,
    multiply: (a, b) => a * b
}

export function caesarCipher(string, key) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const alphabetArr = alphabet.split('');
    const cipherArr = [];

    for (let letter of string){
        let isUpperCase = checkUpperCase(letter);
        let index = alphabetArr.indexOf(letter.toLowerCase());
        let newLetter = '';
        if (index === -1){
            newLetter = letter;
        } else {
            newLetter = alphabetArr[(index + key) % alphabet.length];
            newLetter = isUpperCase ? newLetter.toUpperCase() : newLetter;
        }
        cipherArr.push(newLetter);
    }
    return cipherArr.join('')

}

function checkUpperCase(letter){
    const upperLetter = letter.toUpperCase();
    return letter === upperLetter;
}

export function analyzeArray(arr){
    return {
        average: arr.reduce((prev, curr) => prev += curr, 0) / arr.length,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length
    }
}