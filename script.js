// Inisialisasi Elemen DOM
const alertBox = document.getElementById('alert-box');
const alertText = document.getElementById('alert-text');
const botConfigForm = document.getElementById('bot-config-form');
const sendRequestForm = document.getElementById('send-request-form');
const addTargetForm = document.getElementById('add-target-form');
const targetType = document.getElementById('target-type');
const targetManualGroup = document.getElementById('target-manual-group');
const targetSavedGroup = document.getElementById('target-saved-group');
const targetSaved = document.getElementById('target-saved');
const targetContactList = document.getElementById('target-contact-list');
const chatHistory = document.getElementById('chat-history');
const clearHistoryBtn = document.getElementById('clear-history');

// Variabel Global untuk Kecepatan
let botConfig = JSON.parse(localStorage.getItem('waAIBotConfig')) || {};
let targetContacts = JSON.parse(localStorage.getItem('waAIBotTargets')) || [];
let chatSessions = JSON.parse(localStorage.getItem('waAIBotSessions')) || [];

// ================== FUNGSI UTILITY CEPAT ==================
function showAlert(message, type) {
    alertText.textContent = message;
    alertBox.className = `alert ${type}`;
    setTimeout(() => hideAlert(), 4000);
}

function hideAlert() {
    alertBox.className = 'alert';
}

function openTab(tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    const btns = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    btns.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// ================== FUNGSI KONFIGURASI BOT ==================
function saveBotConfig(config) {
    localStorage.setItem('waAIBotConfig', JSON.stringify(config));
    botConfig = config;
    showAlert('Konfigurasi bot berhasil disimpan!', 'success');
}

function loadBotConfig() {
    if (botConfig.botPhone) document.getElementById('bot-phone').value = botConfig.botPhone;
    if (botConfig.watiKey) document.getElementById('wati-api-key').value =
