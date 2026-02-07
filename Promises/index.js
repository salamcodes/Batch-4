let age = 18;
let promise = new Promise((resolve, reject) => {

   if (age >= 18) {
        resolve()
    } else {
        reject()
    }
})
    .then(() => {
        console.log('you are an adult');
        return 'returned data'
    }).then((res) => {
        console.log(res)
        return 'batch 4'
    }).then((res) => {
        console.log(res)
    })
    .catch(() => {
        console.log('you are not an adult')
    })
    .finally(()=>{
        console.log('loading..')
    })