let encode=document.querySelector('#encode');
         let decode=document.querySelector('#encode');
         let output=document.querySelector('textarea');

         encode.addEventListener('click', () =>{
            output.value=btoa(output.value);
         });
         decode.addEventListener('click', () =>{
            output.value=atob(output.value);
         });

         