const form = document.getElementById('reservationForm');

form.addEventListener('submit', function(e){
  e.preventDefault();

  const name = document.getElementById('name').value;

  alert(`Thank you ${name}! Your table has been booked successfully.`);

  form.reset();
});