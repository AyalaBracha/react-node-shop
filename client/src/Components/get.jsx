import { useEffect, useState } from "react"
import Axios from "axios"
import { Link, useNavigate } from "react-router-dom"

const Get = () => {
  const [products, setProducts] = useState([])
  useEffect(() => { 
    gettAll() },
     [
  ])
  const navigate = useNavigate()

  const gettAll = async (e) => {//.קבלה והצגת כל המוצרים
    // e.preventDefault()
    try {
      const product = await Axios.get('http://localhost:9865/api/product/get')//.then(res => { console.log(res.data, "res") })
      //navigate('/login')
      console.log(product.data);
      setProducts(product.data)
    }
    catch (error) {
      console.error(error)
    }

  }
  const Delete = async(code) => {//מחקת מוצר
        try {

            await Axios.delete(`http://localhost:9865/api/product/delete/${code}`).then(res => { console.log(res, "res");gettAll() })

        }
        catch (error) {
            console.error(error)
        }
    

}

  return (
    <>

      {products.map((item) => {
        
        return (<>
          <div>
            {item.name},
            {item.price},
            <img src={`/${item.image}`}/>
            <button onClick={() => { Delete (item.code) }}>delete</button>
            <button><Link to=""></Link></button>
            <button></button>
          </div>


        </>)
      })}
    </>
  )
}
export default Get
// import { Link, Outlet } from "react-router-dom"

// const Home=()=>{
  


// return(
// <>

// <Link to={`/home/add`}> הוסף מוצר</Link>

// {/* <Link to={`/home/update`}> update</Link>
// <Link to={`/home/delete`}> delete</Link> */}
// {/* <Link to={`/home/get`}> get</Link> */}

// <Outlet/>
// </>
// )
// }
// export default Home