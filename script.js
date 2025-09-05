// Load all content
document.addEventListener('DOMContentLoaded', () => {});

const itemForm = document.querySelector('#item-form');
const itemInput = document.querySelector('#item-input');
const itemList = document.querySelector('#item-list');

const addItem = (e) => {
  e.preventDefault();

  const newItem = itemInput.value;

  //   Validate Input
  if (newItem === '') {
    alert('Please add an item');
    return;
  }

  //   Create list item
  const li = document.createElement('li');
  li.append(newItem);

  const button = createButton('remove-item btn-link text-red');

  li.append(button);

  itemList.append(li);
};

// Fn to create button element
const createButton = (classes) => {
  const button = document.createElement('button');
  button.className = classes;
  const icon = createIcon('fa-solid fa-xmark');
  button.append(icon);
  return button;
};

// Fn to create icon inside of button
const createIcon = (classes) => {
  const icon = document.createElement('i');
  icon.className = classes;
  return icon;
};

itemForm.addEventListener('submit', addItem);
