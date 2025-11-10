

/* Defiing the constants */

const CURRENCY_SYMBOL = '₹';
const EXPENSE_TITLE_WORD_LIMIT = 5;

let initailTotals = 0.00;
let totalExpense = 0.00;

/* Document on load actions */

document.addEventListener("DOMContentLoaded", function() {
    const currecySymbolNodes = document.querySelectorAll('.currency-symbol');
    currecySymbolNodes.forEach( (element) => {
        element.textContent = CURRENCY_SYMBOL;
    });
    document.querySelector('#total-all').textContent    = initailTotals.toFixed(2);
    document.querySelector('#total-today').textContent  = initailTotals.toFixed(2);
    document.querySelector('#total-month').textContent  = initailTotals.toFixed(2);
    document.querySelector("#tx-list").innerHTML = '';
    const inputIds = ["title", "amount", "date", "notes"];
    inputIds.forEach( ( id ) => {
        const el = document.getElementById(id);
        el.addEventListener("input", () => {
            hideErrorMessage(id);
        });
    });
});

const addExpenseBtn = document.querySelector( '#add-expense-btn' );
addExpenseBtn.addEventListener( 'click', ( event ) => {
    event.preventDefault();
    validateAndSumbitFormFields();
});

function clearFormFields() {
    console.log('form fields are cleared');
}

function validateAndSumbitFormFields() {

    var isValidate          = true;
    let expernseTitle       = document.querySelector('#title').value;
    let expenseAmount       = parseFloat(document.querySelector('#amount').value);
    let expenseCategory     = document.querySelector('#category').value;
    let expenseDate         = document.querySelector('#date').value;
    let expenseNotes        = document.querySelector('#notes').value;
    let expenseTitleCount   = expernseTitle.trim().split(/\s+/).length;
    let expenseNotesCount   = expenseNotes.trim().split(/\s+/).length;

    if( expernseTitle == '' ) {
        showErrorMessage( 'title', 'Please enter expense title' );
        isValidate = false;
    }
    
    if( expenseTitleCount > EXPENSE_TITLE_WORD_LIMIT ) {
        showErrorMessage( 'title', `Expense title should not be more than ${EXPENSE_TITLE_WORD_LIMIT} words` );
        isValidate = false;
    }
    if( expenseAmount == '' ) {
        showErrorMessage( 'amount', 'Please enter expense amount' );
        isValidate = false;
    }
    if( isNaN(expenseAmount) ) {
        showErrorMessage( 'amount', 'Please enter a valid amount' );
        isValidate = false;
    }
    console.log(expenseAmount);
    if( expenseAmount <= 0 ) {
        showErrorMessage( 'amount', 'Please enter postive number' );
        isValidate = false;
    }
    if( expenseDate == '' ) {
        showErrorMessage( 'date', 'Please enter expense date' );
        isValidate = false;
    }
    
    if( expenseNotesCount > EXPENSE_TITLE_WORD_LIMIT ) {
        showErrorMessage( 'notes', `Expense notes should not be more than ${EXPENSE_TITLE_WORD_LIMIT} words` );
        isValidate = false;
    }

    if( isValidate === false ) {
        return false;
    }

    let formattedExpenseDate = new Date(expenseDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    let formattedExpenseAmount = parseFloat(parseFloat(expenseAmount).toFixed(2));
    console.log(typeof formattedExpenseAmount);
    showLoader();
    setTimeout(function() {
        document.getElementById("expense-form").reset();
        let editTxnItemId = '';
        let editTxnItemIdObj = document.querySelector('#txn-unique-id');
       
        if( editTxnItemIdObj ) {
             console.log('obj ' + editTxnItemIdObj);
            console.log('value: ' + editTxnItemIdObj.value );
            editTxnItemId = editTxnItemIdObj.value;
            uniqueTxnId = editTxnItemId;

        }
        let uniqueTxnId = Date.now();
        let txnData = {
            'title': expernseTitle,
            'amount': formattedExpenseAmount,
            'category': expenseCategory,
            'date': expenseDate,
            'notes': expenseNotes,
            'uniqueTxnId' : uniqueTxnId
        };

        totalExpense = parseFloat(parseFloat(totalExpense) + formattedExpenseAmount);
        document.querySelector('#total-all').textContent = totalExpense.toFixed(2);
        
        
        
        let txnElement = `<li class="tx tx-${uniqueTxnId}" data-txn-item=${uniqueTxnId}>
            <div class="tx-main">
                <p class="tx-title">${expernseTitle}</p>
                <p class="tx-meta">
                    <span class="badge cat-food">${expenseCategory}</span>
                    <span class="dot">•</span>
                    <time datetime="2025-11-03">${formattedExpenseDate}</time>
                </p>
                <p class="tx-notes">${expenseNotes}</p>
            </div>
            <div class="tx-side">
                <p class="tx-amount">-<span class="currency-symbol"></span>${formattedExpenseAmount.toFixed(2)}</p>
                <div class="tx-actions">
                    <button class="btn-icon" aria-label="Edit Coffee" onClick="editTxn(this);" data-txn-details="${encodeURIComponent(JSON.stringify(txnData))}">✏️</button>
                    <button class="btn-icon" aria-label="Delete Coffee" onClick="deleteTxn(this);">🗑️</button>
                </div>
            </div>
        </li>`;
        console.log('ids: '+editTxnItemId);
        if( editTxnItemId != '' ) {
            console.log(editTxnItemId);
            document.querySelector('.tx-'+editTxnItemId).after(txnElement);
            document.querySelector('.tx-'+editTxnItemId).remove();
        } else {
            document.querySelector('#tx-list').insertAdjacentHTML('beforeend', txnElement);
        }
        
        hideLoader();

    }, 2000);
    document.querySelector('#txn-unique-id').remove();
    document.querySelector('#add-expense-btn span').textContent = 'Add expense';
}

function showErrorMessage( id, message ) {
    document.getElementById(id + "-error").style.display = "block";
    document.getElementById(id + "-error").textContent = message;
}

function hideErrorMessage( id ) {
    document.getElementById(id + "-error").textContent = '';
    document.getElementById(id + "-error").style.display = "none";
}

function showLoader() {
    let spinner = document.querySelector('#btn-spinner');
    spinner.style.display = 'block';
}

function hideLoader() {
    let spinner = document.querySelector('#btn-spinner');
    spinner.style.display = 'none';
}

function clearAllErrorMessage() {
    var allErrorMessageLabel = document.querySelectorAll(".error-message");
    allErrorMessageLabel.forEach( el => {
        el.textContent = '';
        el.style.display = 'none';
    });
}

function editTxn(ref) {
    let jsonString = decodeURIComponent(ref.dataset.txnDetails);
    let jsonObject = JSON.parse(jsonString);
    clearAllErrorMessage();
    document.querySelector('#title').value = jsonObject.title;
    document.querySelector('#amount').value = jsonObject.amount;
    document.querySelector('#category').value = jsonObject.category;
    document.querySelector('#date').value = jsonObject.date;
    document.querySelector('#notes').value = jsonObject.notes;
    document.querySelector('#add-expense-btn span').textContent = 'Edit Expense';
    let hiddenInput = document.createElement('input');
    hiddenInput.type = 'hidden';
    hiddenInput.name = 'txnUniqueId';
    hiddenInput.id = 'txn-unique-id';
    hiddenInput.value = jsonObject.uniqueTxnId;
    let expenseForm = document.querySelector('#expense-form');
    expenseForm.appendChild(hiddenInput);
}

function deleteTxn(ref) {
    console.log('clicked on delete btn');
}