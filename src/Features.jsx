import React from 'react'
import { Container, ListGroup } from 'react-bootstrap'

const Features = () => {
  return (
    <Container className="mt-5">
      <h2>Main Features of React</h2>
      <ListGroup>
        <ListGroup.Item> Component-Based Architecture</ListGroup.Item>
        <ListGroup.Item> Virtual DOM for Performance</ListGroup.Item>
        <ListGroup.Item> One-Way Data Binding</ListGroup.Item>
        <ListGroup.Item> JSX Syntax</ListGroup.Item>
        <ListGroup.Item> Large Community & Ecosystem</ListGroup.Item>
      </ListGroup>
    </Container>
  )
}

export default Features
