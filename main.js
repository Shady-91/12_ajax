axios.get("https://flynn.boolean.careers/exercises/api/random/word")
      .then(function (response) {
            console.log(response)
      })



console.log('Ayax 101');

//creiamo una variabile con endpoint
const api_url_endpoint = 'https://flynn.boolean.careers/exercises/api/random/int'
//selezione il dom element
const resultEl = document.getElementById('result')
console.log(api_url_endpoint, resultEl);
//usiamo axios.get
axios.get(api_url_endpoint)
      .then(res => {
            console.log(res);

            const resultNumber = res.data.response
            console.log(resultNumber);

            resultEl.innerHTML = resultNumber
      })

console.log('Hi There')

//poi gestiamo la risposta con il then