import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as QRCode from 'qrcode';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero.component.html'
})
export class HeroComponent implements OnInit {
  @ViewChild('qrCanvas', { static: true }) qrCanvas!: ElementRef<HTMLCanvasElement>;

  tableNumber = '1';
  tables = ['1', '2', '3', '4', '5'];

  constructor(private router: Router) {}

  ngOnInit() { this.generateQR(); }

  generateQR() {
    const url = `${window.location.origin}/order/${this.tableNumber}`;
    // Uses the actual host (works for both localhost and LAN IP)
    QRCode.toCanvas(this.qrCanvas.nativeElement, url, {
      width: 160,
      color: { dark: '#f5ede4', light: '#2a2218' }
    });
  }

  goToMenu() { this.router.navigate(['/order', this.tableNumber]); }
}
