import React, { Component } from 'react'
import axios from 'axios'
import { TextField } from '@mui/material'
import { Padding } from '@mui/icons-material'

class AxiosGet extends Component {

    constructor(props) {
      super(props)
    
      this.state = {
         post:{},
         errormsg:'',
         id:0
      }
    }

    componentDidUpdate(){
        axios.get(`https://jsonplaceholder.typicode.com/posts/${this.state.id}`)
        .then(response => {
            this.setState({ 
                post:response.data
            })
        })
        .catch(error =>{
            this.setState({
                errormsg:"Invalid URL"
            })
        })
    }

  render() {
    return (
      <>
      <TextField variant='outlined' sx={{marginLeft:"20px"}} placeholder='Get req' onChange={(e) => this.setState({
id:e.target.value
      })}/>
      <ul><li key={this.state.post.id}>{this.state.post.title}</li>
</ul>
</>
    )
  }
}

export default AxiosGet 
