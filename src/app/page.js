'use client';
import * as React from 'react';
import { useSelector } from 'react-redux'; // Import useSelector to get Redux state
import styles from './styles/background.module.css';
import Nav from 'src/components/ui/nav';
import MusicSlider from 'src/components/Player/MenuPlayer';
import Timer from 'src/components/pomodoro/pomodoro';
//import SelectTheme from 'src/components/ui/SelectTheme/SelectTheme';
import './globals.css';
 import { useAuth } from 'src/hooks/useAuth';
import Login from '../app/login/page';
import Weather from 'src/components/Weather/Weather';
import FooterPlayer from 'src/components/Player/FooterPlayer';
import Draggable from 'react-draggable';
import SpotifyWidget from 'src/components/SpotifyPlaylist/Spotify';
import TaskManager from 'src/components/TaskList/TaskList';
import SpotifyPlayer from 'src/components/Player/SpotifyPlayer';
import { ChatInterface } from 'src/components/ChatBot/ui/Interface';

import { Visualizer } from 'src/components/Player/components/ui/Visualizer';
import { Toaster } from 'src/components/Player/components/ui/toaster';
import { Menu, Music } from 'lucide-react';

function Page() {


   // add ability to  add + delete widgets



    return (
        <>
       <Nav />
       <Weather />
        <MusicSlider />
       <Timer />
        
        </>
    );
}

export default Page;
