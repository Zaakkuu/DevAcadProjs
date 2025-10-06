import otherBlogsData from '../data/other-blogs.ts'

interface Props {
    id: number,
    blogTitle: string,
    link: string
}
function otherBlogs (props: Props) {
  return(
    <div>
        <h1 className="Other-blogs"> 
          <a href={props.link}>{props.blogTitle}</a>
          </h1>
       
    </div>

  )
}
export default otherBlogs