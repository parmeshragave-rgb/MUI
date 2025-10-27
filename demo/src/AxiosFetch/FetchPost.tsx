import { TextField, Stack, Toolbar, Button, Box } from '@mui/material'
import React, { Component } from 'react'

class FetchPost extends Component {
  constructor(props) {
    super(props)
    this.state = {
      userId: '',
      title: '',
      body: '',
      id: 0
    }
  }

  submithandler = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(this.state)
      })
      const data = await response.json()
      console.log(data)
    } catch (error) {
      console.log(error)
    }
  }

  updatehandler = async () => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${this.state.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: this.state.userId,
          title: this.state.title,
          body: this.state.body
        })
      })
      const data = await response.json()
      console.log(data)
    } catch (error) {
      console.log(error)
    }
  }

  deletehandler = async () => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${this.state.id}`, {
        method: "DELETE"
      })
      console.log("Deleted:", response)
    } catch (error) {
      console.log(error)
    }
  }

  render() {
    const { userId, title, body, id } = this.state
    return (
      <Box sx={{ alignItems: "center", justifyContent: "center", display: "flex" }}>
        <Toolbar>
          <Stack spacing={2} width={"300px"} sx={{ justifyContent: "center", alignItems: "center" }}>
            <TextField variant="outlined" label="Id" value={id} name="id" onChange={(e) => this.setState({ [e.target.name]: e.target.value })} fullWidth />
            <TextField variant="outlined" label="UserId" value={userId} name="userId" onChange={(e) => this.setState({ [e.target.name]: e.target.value })} fullWidth />
            <TextField variant="outlined" label="Title" value={title} name="title" onChange={(e) => this.setState({ [e.target.name]: e.target.value })} fullWidth />
            <TextField variant="outlined" label="Body" value={body} name="body" onChange={(e) => this.setState({ [e.target.name]: e.target.value })} fullWidth />
            <Button variant="contained" onClick={this.submithandler} fullWidth>Submit</Button>
            <Button variant="contained" onClick={this.updatehandler} fullWidth>Update</Button>
            <Button variant="contained" color="error" onClick={this.deletehandler} fullWidth>Delete</Button>
          </Stack>
        </Toolbar>
      </Box>
    )
  }
}

export default FetchPost
