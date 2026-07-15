const  DiscussCard=async()=>{
    const res=await fetch('https://openapi.programming-hero.com/api/retro-forum/posts')
    const data=await res.json()
    // console.log(data)
    const card=data.posts

    console.log(card)
    KidsCard(card)
    
}
const KidsCard= card =>{
    const leyouteContainer=document.getElementById('leyoute-container')
    card.forEach(cards => {
        console.log(cards)
       const msgBox=document.createElement('div')
       msgBox.classList=`card card-border bg-gray-200 w-6/12`
       msgBox.innerHTML=`<div class=" card-body">
       <div class="">
       <div><img class="w-7" src="${cards.image}" alt=""></div>
     <div class="flex"><h2>#${cards.category}</h2>  <p class="ml-4">Author: ${cards.author['name']}</p></div>
    <h2 class="card-title">${cards.title}</h2>
   
    <p>${cards.description}</p>
    
  </div>


</div>


  <div class="flex justify-between">
    <div class="flex">
   <div id="msg-box" class="flex ml-3">
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"> 
  <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
</svg>
<h2>${cards.comment_count}</h2>
   </div>

<div id="eyes-box" class="flex ml-2">
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>
<h2>${cards.view_count}</h2>
</div>

<div id="time-box" class="flex ml-2">
  
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg>
<h2>${cards.view_count}</h2>
</div>


    </div>

    <div class="mr-4">
     <button class=""><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 3.75H6.912a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H15M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859M12 3v8.25m0 0-3-3m3 3 3-3" />
</svg>
</button>
    </div>
  </div>
  
`
leyouteContainer.appendChild(msgBox)
    });
 
   
 ;
 
}
DiscussCard()

 