function toggle{
qtyId=item.toLowerCase+"-qty";
amtId=item.toLowerCase+"-amt";
if (document.getElementBYId(id).checked){
document.getElementBYId(id).value=false;
}else{
document.getElementBYId(id).value=true;
document.getElementBYId(qtyId).value="";
document.getElementBYId(amtId).value="";
}
}