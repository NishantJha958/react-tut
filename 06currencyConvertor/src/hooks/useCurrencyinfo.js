import {use, useEffect,useState} from 'react'
// creating a custom hook to fetch currency info
function useCurrencyInfo(currency){
    const [data,setData]=useState(null)
    useEffect(()=>{//we will fetch an api containg data about different currency info
fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
.then(res=>res.json())//what does this .then do?? it takes the response or the string data and converts into json format
.then(data=>setData(data[currency]))//after converting the data into json format we will set the data in our state variable
},[currency])//currency is the dependency of this useEffect because whenever the currency changes we want to fetch the new data for that currency
console.log(data)
return data
}
export default useCurrencyInfo;
