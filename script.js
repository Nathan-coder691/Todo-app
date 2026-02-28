
const text = document.getElementById('text');
const ul = document.querySelector('ul');
const counter = document.querySelector('#itemsLeft');
const itemsContainer = document.querySelector('.items'); 
const themeBtn = document.querySelector('#theme-toggle'); 

let count = 0;


text.addEventListener('keydown', (e) => {
    if (e.key === "Enter" && text.value.trim() !== "") {
        const val = text.value;
     
        const html = `
            <li>
                <label class="todo-item">
                    <input type="checkbox" class="check">
                    <span class="checkmark"></span>
                    <span class="work">${val}</span>
                </label>
                <button class="delete">&times;</button>
            </li>`;
        
        ul.insertAdjacentHTML('beforeend', html);
        count++;
        text.value = "";
        updateCounter();
    }
});


ul.addEventListener('click', (e) => {

    if (e.target.classList.contains('delete')) {
        const item = e.target.parentElement;
        
        if (!item.querySelector('.check').checked) {
            count--;
        }
        item.remove();
        updateCounter();
    }

 
    if (e.target.classList.contains('check')) {
        const targetText = e.target.closest('li').querySelector('.work');
        if (e.target.checked) {
            targetText.classList.add('under');
            count--; 
        } else {
            targetText.classList.remove('under');
            count++; 
        }
        updateCounter();
    }
});


const filterTasks = (filterType) => {
    const allItems = document.querySelectorAll('ul li');
    allItems.forEach(item => {
        const isChecked = item.querySelector('.check').checked;
        
        switch(filterType) {
            case 'all':
                item.classList.remove('hidden');
                break;
            case 'active':
                isChecked ? item.classList.add('hidden') : item.classList.remove('hidden');
                break;
            case 'completed':
                !isChecked ? item.classList.add('hidden') : item.classList.remove('hidden');
                break;
        }
    });
};

document.querySelector('#all').addEventListener('click', () => filterTasks('all'));
document.querySelector('#active').addEventListener('click', () => filterTasks('active'));
document.querySelector('#completed').addEventListener('click', () => filterTasks('completed'));


itemsContainer.addEventListener('click', (e) => {
    if (e.target.id === 'clear-completed') { 
        const allItems = document.querySelectorAll('ul li');
        allItems.forEach(item => {
            if (item.querySelector('.check').checked) {
                item.remove();
            }
        });
    }
});

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    // Optional: Switch the icon
    const icon = themeBtn.querySelector('img');
    if (document.body.classList.contains('dark-theme')) {
        icon.src = 'images/icon-sun.svg';
    } else {
        icon.src = 'images/icon-moon.svg';
    }
});


function updateCounter() {
    counter.textContent = `${count < 0 ? 0 : count} items left`;
}