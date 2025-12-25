const poemContent = document.getElementById('poem-content');

function getQueryParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

let poemFile = getQueryParam('poem');

if (!poemFile.endsWith('.txt')) {
    poemFile += '.txt';
}

fetch("poems/" + poemFile)
    .then(response => {
        if (!response.ok) {
            throw new Error('Poem not found');
        }
        return response.text();
    })
    .then(text => {
        poemContent.textContent = text;
    })
    .catch(error => {
        console.error('Error fetching poem:', error);
        poemContent.innerHTML = '<span style="color: #D42426; font-style: italic;">Oh no! This poem seems to be lost in the snow.<br>Please try again.</span>';
    });

