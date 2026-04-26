import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { CardEvento } from "../card-evento/card-evento";
import { Evento } from '../../../model/evento';

@Component({
  selector: 'app-eventos-perto',
  standalone: true,
  imports: [CardEvento],
  templateUrl: './eventos-perto.html',
  styleUrl: './eventos-perto.css',
})
export class EventosPerto implements OnInit {
  // LISTA DE EVENTOS
  listaEventos: Evento[] = [
    {id: 1, titulo: 'Evento de Marketing', data: '24 de fev - sexta-feira às 20:00', local: 'São Paulo - SP', imagem: 'evento4.webp'},
    {id: 2, titulo: 'Workshop de Design', data: '10 de mar - sábado às 14:00', local: 'Rio de Janeiro - RJ', imagem: 'evento2.jpeg'},
    {id: 3, titulo: 'Show Patati & Patatá', data: ' 07 de abr - sábado às 14:00', local: 'Barueri-SP', imagem: 'https://itapeviacontece.com.br/wp-content/uploads/2025/10/IMG_8020.jpeg'},
    {id: 4, titulo: 'Feira de intercâmbio', data: ' Todas às sexta-feiras', local: 'Betim - MG', imagem: 'https://www.tvsorocaba.com.br/wp-content/uploads/2024/05/WhatsApp-Image-2024-05-22-at-11.54.59.jpeg'},
    {id: 5, titulo: 'Babymetal', data: ' 27 de out - segunda-feira às 20:30', local: 'Sorocaba - MG', imagem: 'https://rollingstone.com.br/wp-content/uploads/2025/05/conheca-a-banda-japonesa-babymetal-que-lanca-novo-album-em-breve.jpg'}, 
    {id: 6, titulo: 'Superturnê', data: ' 15 de jan - sábado às 20:45', local: 'São Paulo - SP', imagem: 'https://bhdetalhes.com/wp-content/uploads/2024/02/Jao-superturne.jpg'}   
  ]

  // CONTROLES DE LOCALIZAÇÃO E ESTADO
  localizacaoAtiva = false;
  cidadeDetectada = '';

  @ViewChild('carousel') carousel!: ElementRef;

  async ngOnInit() {
    // 1. IP corre em segundo plano para preencher o título, mas NÃO some com o card
    await this.localizacaoPorIP();
  
    // 2. Checa se o navegador já tem permissão de GPS de visitas anteriores
    if (navigator.permissions) {
      const result = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
      
      // Se o estado for 'granted', o card pode sumir porque o GPS já está autorizado
      if (result.state === 'granted') {
        this.solicitarLocalizacao();
      }
      
      result.onchange = () => {
        if (result.state === 'granted') this.solicitarLocalizacao();
        else this.localizacaoAtiva = false;
      };
    }
  }
  
  async localizacaoPorIP() {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      if (data.city) {
        this.cidadeDetectada = data.city; // Isso atualiza o h1
        // O localizacaoAtiva continua FALSE aqui para o card NÃO sumir
      }
    } catch (error) {
      console.warn('IP não detectado');
    }
  }
  
  solicitarLocalizacao() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('GPS Ativo');
          this.localizacaoAtiva = true; // AGORA o card some, pois temos precisão total
          localStorage.setItem('evena_localizacao_ativa', 'true');
        },
        (error) => { console.error(error); }
      );
    }
  }

  private tratarErroLocalizacao(error: any) {
    switch(error.code) {
      case error.PERMISSION_DENIED:
        console.warn("Usuário negou GPS.");
        break;
      case error.POSITION_UNAVAILABLE:
        console.error("Localização indisponível.");
        break;
      case error.TIMEOUT:
        console.error("A requisição de GPS expirou.");
        break;
    }
  }

  // CONTROLES DO CARROSSEL
  scrollDireita() {
    const cardWidth = this.carousel.nativeElement.firstElementChild?.offsetWidth || 333;
    this.carousel.nativeElement.scrollLeft += (cardWidth + 29);
  }

  scrollEsquerda() {
    const cardWidth = this.carousel.nativeElement.firstElementChild?.offsetWidth || 333;
    this.carousel.nativeElement.scrollLeft -= (cardWidth + 29);
  }

  abrirDetalhes(id: number) {
    console.log("Navegando para o evento ID:", id);
  }
}