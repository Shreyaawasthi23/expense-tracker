import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonTextarea,
  IonActionSheet,
  AlertController,
  NavController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkOutline, chevronForwardOutline, closeCircle } from 'ionicons/icons';

@Component({
  selector: 'app-add-transaction',
  templateUrl: './add-transaction.page.html',
  styleUrls: ['./add-transaction.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    IonTextarea,
    IonActionSheet
  ]
})
export class AddTransactionPage implements OnInit {

  activeTab: 'spend' | 'income' | 'transfer' = 'spend';

  // Spend Tab Data
  spendData = {
    amount: null as number | null,
    date: new Date(),
    time: '',
    paidTo: '',
    category: '',
    payment: '',
    notes: ''
  };

  // Income Tab Data
  incomeData = {
    amount: null as number | null,
    date: new Date(),
    time: '',
    receivedFrom: '',
    category: '',
    payment: '',
    notes: ''
  };

  // Transfer Tab Data
  transferData = {
    amount: null as number | null,
    date: new Date(),
    time: '',
    toAccount: '',
    fromAccount: '',
    notes: ''
  };

  photoPreview: string | null = null;

  // Action Sheet States
  showPaidToSheet = false;
  showCategorySheet = false;
  showPaymentSheet = false;
  showReceivedFromSheet = false;
  showIncomeCategorySheet = false;
  showToAccountSheet = false;
  showFromAccountSheet = false;

  // Dropdown Options
  paidToButtons = [
    { text: 'Self', handler: () => { this.spendData.paidTo = 'Self'; this.showPaidToSheet = false; } },
    { text: 'Satish Kumar', handler: () => { this.spendData.paidTo = 'Satish Kumar'; this.showPaidToSheet = false; } },
    { text: 'Rajesh Sharma', handler: () => { this.spendData.paidTo = 'Rajesh Sharma'; this.showPaidToSheet = false; } },
    { text: 'Priya Patel', handler: () => { this.spendData.paidTo = 'Priya Patel'; this.showPaidToSheet = false; } },
    { text: 'Cancel', role: 'cancel' }
  ];

  categoryButtons = [
    { text: 'Food', handler: () => { this.spendData.category = 'Food'; this.showCategorySheet = false; } },
    { text: 'Transport', handler: () => { this.spendData.category = 'Transport'; this.showCategorySheet = false; } },
    { text: 'Shopping', handler: () => { this.spendData.category = 'Shopping'; this.showCategorySheet = false; } },
    { text: 'Bills', handler: () => { this.spendData.category = 'Bills'; this.showCategorySheet = false; } },
    { text: 'Entertainment', handler: () => { this.spendData.category = 'Entertainment'; this.showCategorySheet = false; } },
    { text: 'Healthcare', handler: () => { this.spendData.category = 'Healthcare'; this.showCategorySheet = false; } },
    { text: 'Education', handler: () => { this.spendData.category = 'Education'; this.showCategorySheet = false; } },
    { text: 'Cancel', role: 'cancel' }
  ];

  paymentButtons = [
    { text: 'Cash', handler: () => { this.updatePayment('Cash'); this.showPaymentSheet = false; } },
    { text: 'HDFC Bank', handler: () => { this.updatePayment('HDFC'); this.showPaymentSheet = false; } },
    { text: 'ICICI Bank', handler: () => { this.updatePayment('ICICI'); this.showPaymentSheet = false; } },
    { text: 'SBI', handler: () => { this.updatePayment('SBI'); this.showPaymentSheet = false; } },
    { text: 'Google Pay', handler: () => { this.updatePayment('Google Pay'); this.showPaymentSheet = false; } },
    { text: 'PhonePe', handler: () => { this.updatePayment('PhonePe'); this.showPaymentSheet = false; } },
    { text: 'Credit Card', handler: () => { this.updatePayment('Credit Card'); this.showPaymentSheet = false; } },
    { text: 'Cancel', role: 'cancel' }
  ];

  receivedFromButtons = [
    { text: 'Satish Kumar', handler: () => { this.incomeData.receivedFrom = 'Satish Kumar'; this.showReceivedFromSheet = false; } },
    { text: 'Company Salary', handler: () => { this.incomeData.receivedFrom = 'Company Salary'; this.showReceivedFromSheet = false; } },
    { text: 'Freelance', handler: () => { this.incomeData.receivedFrom = 'Freelance'; this.showReceivedFromSheet = false; } },
    { text: 'Client Payment', handler: () => { this.incomeData.receivedFrom = 'Client Payment'; this.showReceivedFromSheet = false; } },
    { text: 'Refund', handler: () => { this.incomeData.receivedFrom = 'Refund'; this.showReceivedFromSheet = false; } },
    { text: 'Cancel', role: 'cancel' }
  ];

  incomeCategoryButtons = [
    { text: 'Salary', handler: () => { this.incomeData.category = 'Salary'; this.showIncomeCategorySheet = false; } },
    { text: 'Freelance', handler: () => { this.incomeData.category = 'Freelance'; this.showIncomeCategorySheet = false; } },
    { text: 'Business', handler: () => { this.incomeData.category = 'Business'; this.showIncomeCategorySheet = false; } },
    { text: 'Investment', handler: () => { this.incomeData.category = 'Investment'; this.showIncomeCategorySheet = false; } },
    { text: 'Gift', handler: () => { this.incomeData.category = 'Gift'; this.showIncomeCategorySheet = false; } },
    { text: 'Refund', handler: () => { this.incomeData.category = 'Refund'; this.showIncomeCategorySheet = false; } },
    { text: 'Cancel', role: 'cancel' }
  ];

  accountButtons = [
    { text: 'Cash', handler: () => { } },
    { text: 'HDFC Bank', handler: () => { } },
    { text: 'ICICI Bank', handler: () => { } },
    { text: 'SBI', handler: () => { } },
    { text: 'Google Pay', handler: () => { } },
    { text: 'PhonePe', handler: () => { } },
    { text: 'Cancel', role: 'cancel' }
  ];

  constructor(
    private alertController: AlertController,
    private navCtrl: NavController
  ) {
    addIcons({ checkmarkOutline, chevronForwardOutline, closeCircle });
  }

  ngOnInit() {
    // Set current time
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formattedHours = hours % 12 || 12;
    const timeString = `${formattedHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;

    this.spendData.time = timeString;
    this.incomeData.time = timeString;
    this.transferData.time = timeString;
  }

  updatePayment(value: string) {
    this.spendData.payment = value;
    this.incomeData.payment = value;
  }

  openPaidToOptions() {
    this.showPaidToSheet = true;
  }

  openCategoryOptions() {
    this.showCategorySheet = true;
  }

  openPaymentOptions() {
    this.showPaymentSheet = true;
  }

  openReceivedFromOptions() {
    this.showReceivedFromSheet = true;
  }

  openIncomeCategoryOptions() {
    this.showIncomeCategorySheet = true;
  }

  openToAccountOptions() {
    // Create dynamic buttons for To Account
    const buttons = [
      { text: 'Cash', handler: () => { this.transferData.toAccount = 'Cash'; this.showToAccountSheet = false; } },
      { text: 'HDFC Bank', handler: () => { this.transferData.toAccount = 'HDFC Bank'; this.showToAccountSheet = false; } },
      { text: 'ICICI Bank', handler: () => { this.transferData.toAccount = 'ICICI Bank'; this.showToAccountSheet = false; } },
      { text: 'SBI', handler: () => { this.transferData.toAccount = 'SBI'; this.showToAccountSheet = false; } },
      { text: 'Google Pay', handler: () => { this.transferData.toAccount = 'Google Pay'; this.showToAccountSheet = false; } },
      { text: 'PhonePe', handler: () => { this.transferData.toAccount = 'PhonePe'; this.showToAccountSheet = false; } },
      { text: 'Cancel', role: 'cancel' }
    ];
    // @ts-ignore - ionic action sheet handler
    this.accountButtons = buttons;
    this.showToAccountSheet = true;
  }

  openFromAccountOptions() {
    // Create dynamic buttons for From Account
    const buttons = [
      { text: 'Cash', handler: () => { this.transferData.fromAccount = 'Cash'; this.showFromAccountSheet = false; } },
      { text: 'HDFC Bank', handler: () => { this.transferData.fromAccount = 'HDFC Bank'; this.showFromAccountSheet = false; } },
      { text: 'ICICI Bank', handler: () => { this.transferData.fromAccount = 'ICICI Bank'; this.showFromAccountSheet = false; } },
      { text: 'SBI', handler: () => { this.transferData.fromAccount = 'SBI'; this.showFromAccountSheet = false; } },
      { text: 'Google Pay', handler: () => { this.transferData.fromAccount = 'Google Pay'; this.showFromAccountSheet = false; } },
      { text: 'PhonePe', handler: () => { this.transferData.fromAccount = 'PhonePe'; this.showFromAccountSheet = false; } },
      { text: 'Cancel', role: 'cancel' }
    ];
    // @ts-ignore - ionic action sheet handler
    this.accountButtons = buttons;
    this.showFromAccountSheet = true;
  }

  // FIXED: Explicitly return boolean type
  isValid(): boolean {
    if (this.activeTab === 'spend') {
      const isValid = this.spendData.amount !== null && this.spendData.amount > 0;
      return isValid === true;
    } else if (this.activeTab === 'income') {
      const isValid = this.incomeData.amount !== null && this.incomeData.amount > 0;
      return isValid === true;
    } else {
      const isValid = this.transferData.amount !== null &&
        this.transferData.amount > 0 &&
        this.transferData.toAccount !== '' &&
        this.transferData.toAccount !== null &&
        this.transferData.fromAccount !== '' &&
        this.transferData.fromAccount !== null;
      return isValid === true;
    }
  }

  async saveTransaction() {
    if (!this.isValid()) {
      const alert = await this.alertController.create({
        header: 'Incomplete Information',
        message: 'Please fill in all required fields',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    let transactionData: any = {
      id: Date.now(),
      type: this.activeTab,
      date: new Date(),
      photo: this.photoPreview
    };

    if (this.activeTab === 'spend') {
      transactionData = { ...transactionData, ...this.spendData };
    } else if (this.activeTab === 'income') {
      transactionData = { ...transactionData, ...this.incomeData };
    } else {
      transactionData = { ...transactionData, ...this.transferData };
    }

    console.log('Transaction saved:', transactionData);

    const alert = await this.alertController.create({
      header: 'Success!',
      message: `${this.activeTab.charAt(0).toUpperCase() + this.activeTab.slice(1)} transaction has been saved.`,
      buttons: [{
        text: 'OK',
        handler: () => {
          this.navCtrl.back();
        }
      }]
    });
    await alert.present();
  }

  async saveAndAddAnother() {
    if (!this.isValid()) {
      const alert = await this.alertController.create({
        header: 'Incomplete Information',
        message: 'Please fill in all required fields',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    let transactionData: any = {
      id: Date.now(),
      type: this.activeTab,
      date: new Date(),
      photo: this.photoPreview
    };

    if (this.activeTab === 'spend') {
      transactionData = { ...transactionData, ...this.spendData };
    } else if (this.activeTab === 'income') {
      transactionData = { ...transactionData, ...this.incomeData };
    } else {
      transactionData = { ...transactionData, ...this.transferData };
    }

    console.log('Transaction saved:', transactionData);

    const alert = await this.alertController.create({
      header: 'Saved!',
      message: `Transaction saved. Add another one?`,
      buttons: [{
        text: 'OK',
        handler: () => {
          this.resetForm();
        }
      }]
    });
    await alert.present();
  }

  resetForm() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formattedHours = hours % 12 || 12;
    const timeString = `${formattedHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;

    this.spendData = {
      amount: null,
      date: new Date(),
      time: timeString,
      paidTo: '',
      category: '',
      payment: '',
      notes: ''
    };
    this.incomeData = {
      amount: null,
      date: new Date(),
      time: timeString,
      receivedFrom: '',
      category: '',
      payment: '',
      notes: ''
    };
    this.transferData = {
      amount: null,
      date: new Date(),
      time: timeString,
      toAccount: '',
      fromAccount: '',
      notes: ''
    };
    this.photoPreview = null;
  }

  attachPhoto() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event: any) => {
          this.photoPreview = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }

  removePhoto() {
    this.photoPreview = null;
  }
}