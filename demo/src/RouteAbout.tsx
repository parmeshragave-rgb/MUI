import { Component } from "react";
import AxiosGet from './AxiosFetch/AxiosGet'
import AxiosPost from "./AxiosFetch/AxiosPost";
import FetchPost from "./AxiosFetch/FetchPost";
class RouteAbout extends Component{

render(){
        return(
            <>
            <center><h1>About us</h1></center>
  {/* <AxiosGet />
            
<AxiosPost /> */}
<FetchPost/>
            </>
        )
    }
}
export default RouteAbout