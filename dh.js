const workshors = [
    {id: 1, title: 'Скетчинг', category: 'Творчество', places: 3, description: 'Нарисуем городской пейзаж маркерами.'},
    {id: 2, title: 'Керамика', category: 'Творчество', places: 0, description: 'Сделаем небольшую чашку из глины.'},
    {id: 3, title: 'Робототехника', category: 'Техника', places: 4, description: 'Соберём робота, который объезжает препятствия.'},
    {id: 4, title: '3D-печать', category: 'Техника', places: 0, description: 'Подготовим модель и посмотрим, как её печатает принтер.'},
    {id: 5, title: 'Леттеринг', category: 'Творчество', places: 2, description: 'Сделаем открытку с надписью от руки.'},
];

const categorySelect = document.getElementById('categorySelect')
const onlyOpenCheckbox= document.getElementById('onlyOpenCheckbox')
const MCList = document.getElementById('MCList')

onlyOpenCheckbox.addEventListener("change", () =>{
    renderMC()
})

function renderMC() {
    MCList.innerHTML = '';

    workshors.forEach((workshors) => {
        const item = document.createElement('li')
        const id = document.createElement('span')
        id.textContent = workshors.id

        const title = document.createElement('span')
        title.textContent = workshors.title

        const category = document.createElement('span')
        category.textContent = workshors.category

        const places = document.createElement('span')
        places.textContent = workshors.places

        const description = document.createElement('span')
        description.textContent = workshors.description

        if (onlyOpenCheckbox.checked) {
            if (workshors.places != 0) {
                MCList.append(item)
            }  
        } else {
                MCList.append(item)
        }

        item.append(id, title, category, places, description)
        
    })};
renderMC();