// frontend/src/app/components/form-detalles/form-detalles.component.ts
import { Component, inject, signal, OnInit, effect } from '@angular/core';
import { Router } from '@angular/router';
import { InvitadoService } from '../../services/invitado.service';

@Component({
  selector: 'app-form-detalles',
  standalone: true,
  imports: [],
  templateUrl: './form-detalles.component.html',
  styleUrl: './form-detalles.component.scss'
})
export class FormDetallesComponent implements OnInit {
  private router = inject(Router);
  private svc    = inject(InvitadoService);

  readonly opcionesComportamiento = [
    'Lloraré y negaré haber llorado',
    'Me emocionaré hasta con el pan',
    'Iré de gala y acabaré en chanclas',
    'No perderé de vista al camarero',
    'Daré clases de baile no solicitadas',
    'Lideraré la conga',
    'Cerraré hasta el pueblo',
    'Socializaré hasta con las farolas',
    'Improvisaré sobre la marcha'
  ];

  // Deben coincidir con OpcionesDisponibles de RegalosController
  readonly opcionesRegalo = [
    'María montará un zoo en casa',
    'David pondrá proteínas hasta al café',
    'El Parchís será motivo de crisis matrimonial',
    'Nos iremos de crucero por el Tajo de luna de miel',
    'Simba y Timón seguirán siendo los dueños de la casa'
  ];

  comportamiento = signal<string[]>([]);
  regalos        = signal<string[]>([]);
  mensaje        = signal('');

  constructor() {
    effect(() => {
      this.svc.actualizarDatos({
        comportamiento: this.comportamiento(),
        regalos:        this.regalos(),
        mensaje:        this.mensaje(),
      });
    });
  }

  ngOnInit() {
    const s = this.svc.formState();
    this.comportamiento.set(s.comportamiento);
    this.regalos.set(s.regalos);
    this.mensaje.set(s.mensaje);
  }

  toggleComportamiento(op: string) { this.comportamiento.update(l => toggle(l, op)); }
  toggleRegalo(op: string)         { this.regalos.update(l => toggle(l, op)); }

  cerrar()    { this.router.navigate(['/']); }
  anterior()  { this.router.navigate(['/formulario-alojamiento']); }
  confirmar() { this.router.navigate(['/confirmacion']); }
}

function toggle(lista: string[], op: string): string[] {
  return lista.includes(op) ? lista.filter(x => x !== op) : [...lista, op];
}
