// NOTE: You may use the sample user in the data/user.json file to test your code before your hit the API.
// Write your code below.

$(document).ready(function () {
  // avoid a naming conflict between Bootstrap and jQuery UI.
  var bootstrapButton = $.fn.button.noConflict();
  $.fn.bootstrapBtn = bootstrapButton;

  // Write your code here
  $(".next-btn").click(function () {
    $.get("https://randomuser.me/api/", function (response) {

       

      let = `<div class="profile-container">
        <div class="profile">
          <div class="image">
            <img src="./images/user.jpg" />
          </div>
          <div class="details">
            <p>Name: <span id="name">${response.name}</span></p>
            <p>
              Email:
              <span id="email">${response.email}</span>
            </p>
            <p>Location: <span id="address">${response.address}</span></p>
            <p>Age: <span id="age">${response.age}</span></p>
          </div>
        </div>
      </div>`;

      $(".profile-container").append(card);
    });
  });
});
