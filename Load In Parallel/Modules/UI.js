export class UI {
    constructor(){
        this.errorLog = null;
        this.preview = document.querySelector('.preview');
    }

    toggleErrorLog(show, message = ""){
        if(show){
            this.errorLog = document.createElement('span');
            this.errorLog.classList.add('error-log');
            this.errorLog.textContent = message;
            this.preview.appendChild(this.errorLog);
        }
        else
        {
            if(this.errorLog){
                this.errorLog.remove();
                this.errorLog = null;
            }
        }
    }
}