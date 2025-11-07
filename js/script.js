    function getData() {
      fetch('https://dog.ceo/api/breeds/list/all')
        .then((response) => response.json())
        .then((data) => {
          const breeds = Object.keys(data.message);
          let output = '';

          breeds.forEach(breed => {
            output += `<div onclick="showImages('${breed}')">${breed}</div>`;
          });

          document.querySelector('.left-sidebar').innerHTML = output;
        })
        .catch((err) => console.log(err));
    }

   
    function showImages(breed) {
      fetch(`https://dog.ceo/api/breed/${breed}/images`)
        .then((response) => response.json())
        .then((data) => {
          const right = document.querySelector('.right-content');
          right.innerHTML = ''; 

          data.message.forEach(imgUrl => {
            right.innerHTML += `<img src="${imgUrl}" alt="${breed}">`;
          });
        })
        .catch((err) => console.log(err));
    }
    getData();