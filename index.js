import { menuArray } from './data.js'

const container = document.getElementById('container')
const sectionOrder = document.getElementById('section-order')

function getMenuHtml() {
    container.innerHTML = menuArray.map(item =>
        `<div class="container">
            <div class="content">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p class="ingredient">${item.ingredients.join(', ')}</p>
                    <h3>$${item.price}</h3>
                </div>
            </div>
            <button class="product-add" data-add="${item.id}">+</button>
        </div>`
    ).join('')
}

let order = []

function handleAddClick(itemId) {
    const targetItem = menuArray.find(item => item.id === Number(itemId))
    document.getElementById('thanks').classList.add('hidden')
    order.push(targetItem)
    renderOrder()
}

function handleRemoveClick(index) {
    order.splice(Number(index), 1)
    renderOrder()
}

function renderOrder() {
    if (order.length === 0) {
        sectionOrder.classList.add('hidden')
        return
    }
    sectionOrder.classList.remove('hidden')
    document.getElementById('item-list').innerHTML = order.map((item, index) =>
        `<div class="item">
            <div class="yes">
                <h2>${item.name}</h2>
                <button data-remove="${index}">remove</button>
            </div>
            <h3>$${item.price}</h3>
        </div>`
    ).join('')
    const totalPrice = order.reduce((total, item) => total + item.price, 0)
    document.getElementById('total-price').textContent = `$${totalPrice}`
}

document.addEventListener('click', function(e) {
    const modalIsOpen = !document.getElementById('modal').classList.contains('hidden')
    if (modalIsOpen) {
        return
    }
    if (e.target.dataset.add) {
        handleAddClick(e.target.dataset.add)
    } else if (e.target.dataset.remove) {
        handleRemoveClick(e.target.dataset.remove)
    } else if (e.target.dataset.complete) {
        document.getElementById('modal').classList.remove('hidden')
    }
})

document.getElementById('payment-form').addEventListener('submit', function(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    const name = formData.get('fullName')
    document.getElementById('modal').classList.add('hidden')
    const thanks = document.getElementById('thanks')
    sectionOrder.classList.add('hidden')
    thanks.textContent = `Thanks, ${name}! Your order is on its way!`
    thanks.classList.remove('hidden')
    order = []
    e.target.reset()
})

getMenuHtml()