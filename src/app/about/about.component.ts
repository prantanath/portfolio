import { Component } from '@angular/core';
import {NgOptimizedImage} from "@angular/common";


@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  gradientColorClass = "bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent";

  downloadCV(){
    const link = document.createElement('a');
    link.href = './pranta_cv.pdf';
    link.download = 'Pranta_Nath_Nayan_CV.pdf';
    link.click();
  }
  about_one = "I'm a Software Engineer passionate about building meaningful digital experiences through intuitive, user-centric applications. I enjoy turning ideas into engaging, functional solutions.";

  about_two = "My research explores the applications of AI and ML in high-stakes domains, focusing on developing reliable and impactful solutions to address complex real-world challenges.";

  about_three = "I'm always excited to learn, experiment with emerging technologies, and turn ideas into reality. Explore my work and hit me up for collaborations or tech talks!";}
