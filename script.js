function darkhandler(){
document.body.classList.remove('light')
document.body.classList.add('dark')
 document.querySelectorAll('.light').forEach(function(ele){
ele.classList.add('dark')
    ele.classList.remove('light');
})
}