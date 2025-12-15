import React from 'react'
import Button from "react-bootstrap/Button";

import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';

export default function NextSteps() {
  return (
    <div className="bg-dark min-vh-100 p-4">

  <h1 className='pt-3 text-white ms-5'>What Are My Next Steps</h1>
  <p className='pt-2 text-white ms-5'>Discover your next steps at Legacy Hills Church as you grow in faith, connect with <br/>
  others, and walk out God's calling on your life.</p>
         <CardGroup className="gap-4">

         <Card bg="dark" text="white" className="border-secondary">
           <Card.Img
            variant="top"
            src="https://media.istockphoto.com/id/1915069291/photo/beautiful-golden-sunset-sky-fiery-orange-sunset-sky.jpg?s=1024x1024&w=is&k=20&c=j14zG9KtzriT1pqjA2zlLapyObUcwj0-ewvvdm52Re8="
          />
          <Card.ImgOverlay className="d-flex flex-column justify-content-end bg-dark bg-opacity-50"></Card.ImgOverlay>
          <Card.Body>
            <Card.Title>Card title</Card.Title>
            <Card.Text>
              This is a wider card with supporting text below as a natural lead-in
              to additional content.
            </Card.Text>
             <Button variant="light" className="w-fit">
              Join Now
            </Button>
          </Card.Body>
        </Card>

        <Card bg="dark" text="white" className="border-secondary">
           <Card.Img
            variant="top"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          />
          <Card.ImgOverlay className="d-flex flex-column justify-content-end bg-dark bg-opacity-50"></Card.ImgOverlay>
          <Card.Body>
            <Card.Title>Card title</Card.Title>
            <Card.Text>
              This is a wider card with supporting text below as a natural lead-in
              to additional content.
            </Card.Text>
             <Button variant="light" className="w-fit">
              Join Now
            </Button>
          </Card.Body>
        </Card>

       
         <Card bg="dark" text="white" className="border-secondary">
           <Card.Img
            variant="top"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          />
          <Card.ImgOverlay className="d-flex flex-column justify-content-end bg-dark bg-opacity-50"></Card.ImgOverlay>
          <Card.Body>
            <Card.Title>Card title</Card.Title>
            <Card.Text>
              This is a wider card with supporting text below as a natural lead-in
              to additional content.
            </Card.Text>
             <Button variant="light" className="w-fit">
              Join Now
            </Button>
          </Card.Body>
        </Card>
      </CardGroup>
    </div>
  );
}
