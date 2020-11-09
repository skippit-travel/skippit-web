import React, { useState, useCallback } from 'react';
import styled from 'styled-components';

const Menu = styled.div`
    width: 25px;
    height: 25px;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
	position:relative;
	cursor:pointer;
	.dot {
		width:4px;
		height:4px;
		border-radius:2px;
		background:#000;
	}
`;
const MenuPopup = styled.div`
	display:none;
	width:120px;
	padding:15px 20px;
	border:1px solid #ccc;
	background:#fff;
	position:absolute;
	bottom:-60px;
	right:-10px;
	box-shadow:0 1px 10px -5px rgba(0,0,0,.15);
	z-index:60;
	cursor:default;
	&.is-open {
		display:block;
	}
`;
const MenuItem = styled.button`
    margin:0;
    padding:0;
    width:100%;
    font-size:16px;
    text-align:left;
    border:none;
    background:transparent;
    cursor:pointer;
    outline:0;
`;

const BookingMenu = ({ onAccept }) => {
    const [isOpen, setOpen] = useState(false);

    const toggleMenu = useCallback(() => {
        setOpen(state => !state);
    }, [setOpen]);

    return (
        <Menu onClick={toggleMenu}>
            <div className="dot"/>
            <div className="dot"/>
            <div className="dot"/>
            <MenuPopup className={isOpen ? 'is-open' : ''}>
                <ul>
                    {
                        onAccept &&
                        <li><MenuItem onClick={onAccept}>Accept</MenuItem></li>
                    }
                </ul>
            </MenuPopup>
        </Menu>
    );
};

export default BookingMenu;