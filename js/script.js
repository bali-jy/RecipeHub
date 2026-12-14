// Search recipes by their title.
const searchInput = document.getElementById('recipeSearch');

if (searchInput) {
  const recipeCards = document.querySelectorAll('.searchable');
  const countLabel = document.getElementById('recipeCount');
  const emptyMessage = document.getElementById('emptyMessage');

  searchInput.addEventListener('input', function () {
    const searchText = this.value.toLowerCase().trim();
    let visibleCount = 0;

    recipeCards.forEach(function (card) {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const isMatch = title.includes(searchText);
      card.hidden = !isMatch;
      if (isMatch) visibleCount++;
    });

    countLabel.textContent = visibleCount + (visibleCount === 1 ? ' recipe' : ' recipes');
    emptyMessage.hidden = visibleCount !== 0;
  });
}

// Show or hide password fields.
document.querySelectorAll('.show-password').forEach(function (button) {
  button.addEventListener('click', function () {
    const field = document.getElementById(this.dataset.target);
    if (field.type === 'password') {
      field.type = 'text';
      this.textContent = 'Hide';
    } else {
      field.type = 'password';
      this.textContent = 'Show';
    }
  });
});

// Demo form feedback. This project does not use a real database.
document.querySelectorAll('.demo-form').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const note = form.parentElement.querySelector('.form-note');
    if (note) {
      note.textContent = 'Form submitted for demonstration. No account data was saved.';
    }
  });
});
