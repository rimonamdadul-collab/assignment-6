const  DiscussCard=async()=>{
    const res=await fetch('https://openapi.programming-hero.com/api/retro-forum/posts')
    const data=await res.json()
    console.log(data)
    const card=data.posts

    // console.log(card)
    KidsCard(card)
    
}
const KidsCard= card =>{
  
    const leyouteContainer=document.getElementById('leyoute-container')
    card.forEach(cards => {
        
        console.log(cards)
       const msgBox=document.createElement('div')
       msgBox.classList=`card card-border bg-gray-200 `
       msgBox.innerHTML=`<div class=" card-body">
       <div class="flex gap-4">
    <!-- Image -->
    <div>
        <img class="w-16 h-16 rounded-lg object-cover"
             src="${cards.image}"
             alt="">
    </div>

    <!-- Content -->
    <div>
        <div class="flex items-center gap-4">
            <h2>#${cards.category}</h2>
            <p>Author: ${cards.author.name}</p>
        </div>

        <h2 class="card-title mt-4">${cards.title}</h2>

        <p class="mt-4">${cards.description}</p>
    </div>
</div>



  <div class="flex justify-between ml-14 mt-4">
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
     <button id="text-Area-btn" onclick="inboxMsgbox('${cards.title}',${cards.view_count})" class=""><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 3.75H6.912a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H15M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859M12 3v8.25m0 0-3-3m3 3 3-3" />
</svg>
</button>
    </div>
  </div>
  
`
leyouteContainer.appendChild(msgBox);

});
 
 
}

DiscussCard()
const inboxMsgbox=(title, viewCount)=>{
    const textAreaBtn=document.getElementById('text-Area-btn')
    textAreaBtn.value;
    const p=document.createElement('p')
    p.innerText=cards.title
    textAreaBtn.appendChild(p)
}


 
const LatestPosts=async()=>{
       const res=await fetch('https://openapi.programming-hero.com/api/retro-forum/latest-posts')
       const data= await res.json()
      console.log(data)
      
      posts2(data)
}


function posts2(data){
  const PostsContainer=document.getElementById('Posts-container')
  data.forEach(posts => {
    const div=document.createElement('div')
    div.classList=('card bg-gray-100 w-96 shadow-sm')
    div.innerHTML=`
      <figure>
    <img class="p-5 rounded-3xl"
      src="${posts.cover_image}"
      alt="Shoes" />
  </figure>
  <div class="flex ml-5"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
</svg><h2>${posts?.author?.posted_date || 'No publish date'}</h2>
</div>
  <div class="card-body">
    <h2></h2>
    <h2 class="card-title">${posts.title}</h2>
    <p>${posts.description}</p>
    
  </div>

  <div class="flex">
   <div> <img class="w-10 h-10 ml-6 rounded-lg object-cover" src="${posts.profile_image}" alt=""></div>
   <div class="ml-4"><h2>${posts?.author?.name || 'Unknown'}</h2><p>${posts?.author?.designation || 'Unknown'}</p></div>
  </div>
    `
    PostsContainer.appendChild(div)
  });
    
}


LatestPosts()