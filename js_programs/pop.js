var win;
function openPopup(){
    console.log("Inside popup function.");
    // window.open is a built-in function and it has 3 parameters :
    win = window.open("secondpop.html","This is a popup window","height=500, width=300, menubar=yes, toolbar=yes");
}
function fn(){
    opener.process();
    // the popup.html is called opener here as it is th eone which opened secondpop.html
}
function process(){
    win.close();
}