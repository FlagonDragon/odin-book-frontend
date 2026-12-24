import { useNavigate } from "react-router";

function CommentDiv({comment}) {

  const navigate = useNavigate();

  return(

  <div className="commentContainer"> 

    <div 
      className="commentTop"
      onClick={() => navigate(`/users/${comment.authorName}`, {state: { username: comment.authorName } } )}
    >
      {comment.authorName}
    </div>

    <div className="commentBot">

      <div>{comment.content}</div>
      
      <div>{comment.timestamp.slice(0, -5)}</div>

    </div>

      
  </div>

  )

}

export default CommentDiv;