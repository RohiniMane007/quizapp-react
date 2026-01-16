import React from "react";
import { Card, Button, Form } from "react-bootstrap";

const CustomCard = React.memo(({title})=>{
    return (
        <div>
            <Card>
                <Card.Title>{title}</Card.Title>
            </Card>
        </div>
    );
});

export default CustomCard;