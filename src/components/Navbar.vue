<template>
    <div><nav class = "navbar navbar-expand-lg navbar-dark bg-dark shadow-md fixed-top">
    <a class="navbar-brand text-success">The Navbar</a>
    <ul class="navbar-nav ml-auto">
        <li class ="nav-item">
            <router-link to="/home">Home</router-link>
            <router-link to="/about">About</router-link>
            <router-link to="/contact">Contact</router-link>
            
        </li>
    </ul>
    </nav>
    <router-view/>
    </div>
    </template>