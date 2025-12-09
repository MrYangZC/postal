window.UE.registerUI('imgbutton', function (editor, uiName) {
  //注册按钮执行时的command命令，使用命令默认就会带有回退操作
  // editor.registerCommand(uiName,{
  //     execCommand:function(){
  //         alert('execCommand:' + uiName)
  //     }
  // });
  var iconUrl = editor.options.UEDITOR_HOME_URL + 'customize/image.png';

  //创建一个button
  var btn = new window.UE.ui.Button({
    //按钮的名字
    name: uiName,
    //提示
    title: '单图上传',
    //需要添加的额外样式，指定icon图标，这里默认使用一个重复的icon
    cssRules: `background-image: url('` + iconUrl + `') !important;background-size: cover;`,
    //点击时执行的命令
    onclick: function () {

      var myEvent = new CustomEvent('event_name', {
        detail: {name: '', file: '', editor: editor,}
      });
      if (window.dispatchEvent) {
        window.dispatchEvent(myEvent);
      } else {
        window.fireEvent(myEvent);
      }
      // let input = document.createElement('input')
      // input.type = 'file'
      // input.accept = 'image/*'
      // input.style.display = 'none'
      // document.body.appendChild(input)
      // input.click()
      // input.addEventListener('change', (e) => {
      //   let type = e.target.files[0].type
      //   if (/^image\//g.test(type)) {
      //     let split = type.split('image/')
      //     let name = new Date().getFullYear() + '年/images/' + new Date().getTime() + '.' + split[1];
      //     let file = e.target.files[0];
      //     // myEvent.detail.name = name;
      //     // myEvent.detail.file = file;
      //     // // 随后在对应的元素上触发该事件
      //     // if (window.dispatchEvent) {
      //     //   window.dispatchEvent(myEvent);
      //     // } else {
      //     //   window.fireEvent(myEvent);
      //     // }
      //     var myEvent = new CustomEvent('event_name', {
      //       detail: {name: '', file: '', editor: editor,},
      //     });
      //
      //
      //   }
      //
      //   // editor.execCommand(uiName);
      //
      //
      // })
      //这里可以不用执行命令,做你自己的操作也可

    }
  });

  //当点到编辑内容上时，按钮要做的状态反射
  editor.addListener('selectionchange', function () {
    var state = editor.queryCommandState(uiName);
    if (state == -1) {
      btn.setDisabled(true);
      btn.setChecked(false);
    } else {
      btn.setDisabled(false);
      btn.setChecked(state);
    }
  });

  //因为你是添加button,所以需要返回这个button
  return btn;
}/*index 指定添加到工具栏上的那个位置，默认时追加到最后,editorId 指定这个UI是那个编辑器实例上的，默认是页面上所有的编辑器都会添加这个按钮*/);
