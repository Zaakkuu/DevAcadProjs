import postData from '../data/posts.ts'
import Post from './Posts.tsx'
import headerData from '../data/header.ts'
import Header from './Header.tsx'
import Footer from './Footer.tsx'
import footerData from '../data/footer.ts'
import otherBlogsData from '../data/other-blogs.ts'
import OtherBlog from './Other-blogs.tsx'
import recentEnteriesData from '../data/recent-entries.ts'
import RecentEntries from './Recent-entries.tsx'

function Posts() {
  return (
    <div>
      {postData.map((post) => (
        <Post key={post.id} {...post} />
      ))}
    </div>
  )
}

function HeaderBlock() {
  return (
    <div>
      <Header title={headerData.title} link={headerData.link} />
    </div>
  )
}

function OtherBlogs() {
  return (
    <div>
      {otherBlogsData.map((blog) => (
        <OtherBlog key={blog.id} {...blog} />
      ))}
    </div>
  )
}

function FooterBlock() {
  return (
    <div>
      <Footer copyright={footerData.copyright} author={footerData.author} />
    </div>
  )
}
function RecentEntriesF() {
  return (
    <div>
      {recentEnteriesData.map((entry) => (
        <RecentEntries key={entry.id} {...entry} />
      ))}
    </div>
  )
}
function App() {
  return ( 
    <>
    <div className="mainContent">
    <div className="headerBlock">
  <Header title={headerData.title} link={headerData.link} />
</div>
<div className="blogBlock">
        <Posts />
      </div>
      <div className="recentEntriesBlock">
        <RecentEntriesF />
      </div>
      <div className="otherBlogsBlock">
      <OtherBlogs />
      </div>
      <div className="footerBlock">
        <Footer copyright={footerData.copyright} author={footerData.author} />
      </div>
      </div>
      </>
  )
}

export default App
