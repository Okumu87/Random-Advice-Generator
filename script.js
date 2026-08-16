const adviceNum = document.getElementById('advice-num');
const adviceText = document.getElementById('advice-text');
const fetchBtn = document.getElementById('fetch-btn');

const getAdvice = async () => {
    try {
        fetchBtn.disabled = true;
        adviceText.textContent = 'Loading advice...';

        const response = await fetch('https://api.adviceslip.com/advice');

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const data = await response.json();

        adviceNum.textContent = data.slip.id;
        adviceText.textContent = `"${data.slip.advice}"`;
    } 
    
    catch (error) {
        adviceText.textContent = 'Failed to load advice. Please try again.';
        console.error('Fetch error:', error);
    } 
    
    finally {
        fetchBtn.disabled = false;
    }
};

fetchBtn.addEventListener('click', getAdvice);

getAdvice();