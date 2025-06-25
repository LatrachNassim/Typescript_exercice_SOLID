// À compléter
class BankAccount {
  private _accountNumber :string;
  private _balance: number;
  private _ownerName: string;

    constructor(_accountNumber: string, _ownerName: string) {
        _accountNumber = _accountNumber,
        _ownerName = _ownerName;

  }
  public deposit(amount: number): void {
    if (amount <= 0) throw new Error("Montant invalide");
    this._balance += amount
  }

  public withdraw(amount: number): boolean {

  }

  public getBalance(): number {
    return this._balance;
  }

  public getAccountInfo(): string {
    return this._accountNumber;
  }
  // TODO: Méthodes publiques
  // - deposit(amount: number): void
  // - withdraw(amount: number): boolean
  // - getBalance(): number
  // - getAccountInfo(): string
}