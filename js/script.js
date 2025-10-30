({/write JS.
    document.addEventListener('DOMContentLoaded',function(){
        const paragraph=document.getElementById('paraJs')
        paragraph.innerHTML ='content changed courtsey of Javascript'
      })
      const newDiv=document. createElement ('div')
      newDiv.set Attribute("class","center-box")
      image.src="assests/unnammed.jpg"
      image.alt="my local image"
      //add image to the div
      newDiv.appendChild(image)
      document. getElentaryId('mainContent'). appendChild(newDiv)
      buttonClick.disabled=true})
      // here form capture
      const contactUs = document. getElementById('contactform')
      contactUs.addEventListener ("submit", function(e){
        e.preventDefault()
        // picking values from input
        const email = document- getElementByid('email').value
        const phone = document- getElementById("phoneNo"),value
        const name - document - getElementaryId("Name"),value
        const msg- 'the persona'+name + "email is"+email +"phone:" +phone
        //alert(msg)
        const msgdiv-document.createElement("p")
        msgdiv.innerHTML - msg
        document. getElementById("footer").appendChild
      }