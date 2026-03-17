let products=[]
let currentPage = 1
const perPage=5
const form = document.getElementById("productForm")
const code = document.getElementById("code")
const name = document.getElementById("name")
const price = document.getElementById("price")
const table = document.getElementById("productList")
const pagination = document.getElementById("pagination")
form.addEventListener("submit",function(e){
e.preventDefault()

let codeValue = code.value.trim()
let nameValue = name.value.trim()
let priceValue = price.value.trim()

if(codeValue===""){
alert("Mã sản phẩm không được để trống ")
return
}
if(products.some( p => p.code === codeValue)){
alert("Mã sản phẩm đã tồn tại ")
return
}
if( nameValue ===""){
alert("Tên sản phẩm không được để trống ")
return
}
if(  nameValue.length < 3){
alert("Tên sản phẩm phải có ít nhất 3 ký tự ")
return
}
if( priceValue ===""){
alert("Giá sản phẩm không được để trống ")
return
}
if( Number ( priceValue) <= 0 || Number (priceValue) < 1000){
alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ")
return
}
})

