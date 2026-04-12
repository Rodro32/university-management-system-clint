const newArray = AdminPaths2.reduce((acc, item) =>{
  if(item.path && item.element){
    acc.push({
      key:item.name,
      label:'NAVLINK',
    });
  }
  if(item.children){
    acc.push({
      key:item.name,
      label:item.name,
      children:item.children.map(child=>({
        key:child.name,
        label:'NAVLINK',
      }))
    })
  };
})