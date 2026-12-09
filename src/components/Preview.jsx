function Preview({ otherUser, chat, lastMsg, online }) {

    // Note: in (otherUser.online || online) we check if user is online either through prisma DB field (user.online) or by recent activity (online)

    return(

    <div className="previewContainer">

        <div className="div1">

            <div className="nameContainer">

                {chat ?

                    <h2>{chat.title}</h2>

                :

                    <>
                    <h2>{otherUser.username}</h2>
                    <div className={(otherUser.online || online) ? "online true" : "online"}></div>
                    </>
                
                }
            

            </div>


        </div>

        <div className="div2">

            {lastMsg ? 
            
                (lastMsg.image == true ? 
                    <p>Image</p> 
                    : 
                    <p>{lastMsg.content}</p>
                )
                
                : 
            
                <p></p>
            }

        </div>
        
    </div>

    )

}

export default Preview;