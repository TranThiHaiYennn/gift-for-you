export async function GET() {

const songs = [

"https://www.youtube.com/embed/5qap5aO4i9A",
"https://www.youtube.com/embed/jfKfPfyJRdk",
"https://www.youtube.com/embed/DWcJFNfaw9c"

]

const random = songs[Math.floor(Math.random()*songs.length)]

return Response.json({
 song: random
})

}