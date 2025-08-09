import { Component } from '@angular/core';
import { BadWordsService } from './services/bad-words.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'badwords-app';
  comment: string = '';
  result: any = null;
  comments: string[] = [];

  constructor(private badWordsService: BadWordsService) {}

  ngOnInit() {
    this.getComments();
  }

  checkBadWords() {
  const commentObj = { Texto: this.comment };
  this.badWordsService.addWord(commentObj).subscribe({
    next: (res: any) => {
      this.result = res.Content;
      console.log('Respuesta del servidor:', res);
      if (res.status === 'error')
        alert(res.info);
      // if(res.status === 'success') {
      // } else {
      //   alert(res.Info);
      // }
    },
    error: (err) => {
      console.error('Error en la llamada:', err);
    }
  });
}

getComments() {
  this.comments.length = 0; // Limpiar comentarios previos
  this.badWordsService.getAll().subscribe({
    next: (comments: string[]) => {
      comments.forEach((comment: any) => {
        // console.log('Comentario:', comment);
        this.comments.push(comment['texto']);
      });
      // console.log('Comentarios obtenidos:', comments);
    },
    error: (err) => {
      console.error('Error al obtener comentarios:', err);
    }
  });
}


}
