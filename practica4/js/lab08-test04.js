
// convert comma-separated values into an array
const countries = csv.split(',');
console.log('Variable Countries: '+countries);

// convert array into delimited string
const delimitedString= countries.join(',');
console.log(delimitedString);

// check if these are arrays
console.log('CSV ' + (Array.isArray(csv) ? ' no es Arreglo':'es un Arreglo'));
console.log('Countries' + (Array.isArray(countries) ? ' no es Arreglo':'es un Arreglo'));

//  sort a simple array 
countries.sort();
console.log('Countries sorteado: '+countries);

// reverse the sort
countries.reverse();
console.log('Countries revertido: '+countries);

// remove the first element
countries.shift()
console.log('Arreglo despues de eliminar el primer elemento:' + countries);

// remove the last element
countries.pop()
console.log('Arreglo despues de eliminar el ultimo elemento:' + countries);

// add new elements to the front of the array
countries.unshift('Mexico','Peru');
console.log('Se agregaron 2 paises al inicio: ' + countries);

// search for element
console.log('El pais Germany ' +(countries.includes('Germany') ?'si':'no')+' esta en el arreglo countries');

// search for element index
console.log('El indice del pais "Germany" es: '+ countries.indexOf('Germany'));

// make a new array by extracting from another array
const newArr = countries.splice(2,3);
console.log('Nuevo Arreglo Generado: ' + newArr);

console.log('---------------------');

// there are other array methods which you will learn in Ch 10 */


// use a loop to output all cities whose continent=="NA"
for(let city of cities){
   if(city.continent =="NA"){
      console.log(`Ciudad: ${city.city}, Pais: ${city.country}`);
   }
}

console.log('---------------------');

// use a loop to output gallery names whose country=="USA"

let galleriesName = '';
galleries.forEach(e =>{
   if(e.location.country == 'USA'){
      galleriesName = galleriesName + e.name + ', ';
   }
});
console.log('Nombres de las galerias de USA: ' + galleriesName);

console.log('---------------------');

// convert JSON colorsAsString to js object
const colors = JSON.parse(colorsAsString);

// use a loop to output color name if luminance < 75
let color_names = '';
for (let i = 0; i < colors.length;i++){
   let color = colors[i];

   if(color.luminance < 75){
      color_names = color_names + color.name + ', ';
   }
}
console.log('Los colores con una luminidad mayor a 75 son: '+color_names);

console.log('---------------------');

// use two nested loops - outer: loop thru colors
for (let color of colors){
   const color_name = color.name;
   let rgb = 0;
   for(let i = 0; i < color.rgb.length; i++){
      rgb += color.rgb[i];
   }

   console.log(`Color: ${color_name}, Suma de RGB:${rgb}`);
}


console.log('---------------------');

/* use a loop output using document.write a unordered
   list of links to the galleries in the galleries array.
   Make the label of the link the name property, and the href
   the url property */
document.write('<ul>');

for(let gallery of galleries){
   document.write("<li>");
   document.write(`<a href="${gallery.url}">${gallery.name}</a>`);
   document.write("</li>");
}

document.write('</ul>');





