class Snack {
  id;
  name;
  category;
  calories;

  constructor(id, name, category, calories) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.calories = calories
  }
}

async function fetchSnacks() {
  const response = await fetch("./data.json");
  const error_text_el = document.getElementById('error');
  try {
    const data = await response.json();
    raw_snacks = data.snacks;
    for (const item of raw_snacks) {
      snacks.push(new Snack(
        item.id,
        item.name,
        item.category,
        item.calories
      ))
    }
    render(snacks);
    error_text_el.textContent = "";
  } catch (error) {
    error_text_el.textContent = "Error fetching snacks";
  }
}

function render(snack_objs) { // takes as a param the list of snacks (could be filtered)
  clearListUI(); //  clear all current items to refresh
  const snack_list_el = document.getElementById('list');
  for (const snack of snack_objs) {
    const snack_li = document.createElement('li');
    snack_li.textContent = `${snack.name} --- ${snack.category} --- ${snack.calories} cal`;
    snack_list_el.appendChild(snack_li)
    // toggle eaten class
    snack_li.addEventListener('click', (e) => {
      if (e.target.classList.contains('eaten')) {
        e.target.classList.remove('eaten')
      } else {
        e.target.classList.add('eaten');
      }
    })
  }
}

function clearListUI() {
  const main = document.getElementById('main');
  const snack_list = document.getElementById('list');
  main.removeChild(snack_list);
  const new_snack_list = document.createElement('ul');
  new_snack_list.id = "list";
  main.appendChild(new_snack_list)
}

const search_input = document.getElementById('search');
search_input.addEventListener('input', (e) => {
  handleSearchInput(e.target.value.toLowerCase());
})

function handleSearchInput(lowercase_search_text) {
  filtered_snacks = [];
  for (const snack of snacks) {
    const lowercase_snack_name = snack.name.toLowerCase();
    if (lowercase_snack_name.includes(lowercase_search_text)) {
      filtered_snacks.push(snack)
    }
  }
  render(filtered_snacks);
}

const add_form = document.getElementById('form');
add_form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const category = document.getElementById('category').value.trim();
  const calories = document.getElementById('calories').value.trim();

  const error_text_el = document.getElementById('error');
  if (!name) {
    error_text_el.textContent = 'Please include a name.';
  } else if (!category) {
    error_text_el.textContent = 'Please include a category.';
  } else if (!calories || isNaN(calories) || calories <= 0) {
    error_text_el.textContent = 'Calories should be a positive integer';
  } else { // succesful submit
    error_text_el.textContent = "";
    const new_snack = new Snack(
      Number(Date.now()),
      name,
      category,
      Number(calories)
    )
    snacks.push(new_snack)
    // console.log(snacks)

    // clear form fields
    document.getElementById('name').value = "";
    document.getElementById('category').value = "";
    document.getElementById('calories').value = "";

    // render considering search input
    handleSearchInput(document.getElementById('search').value.toLowerCase())
  }
})



const snacks = [];

fetchSnacks();