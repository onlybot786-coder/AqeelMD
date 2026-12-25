import 'dotenv/config';
const _prefixes = process.env.PREFIXES ? process.env.PREFIXES.split(',') : ['.','!','/','#'];
const config = {
    botName:      process.env.BOT_NAME      || 'AQEELKING',
    botOwner:     process.env.BOT_OWNER     || 'AQEELKING',
    ownerNumbers: (process.env.OWNER_NUMBERS || process.env.OWNER_NUMBER || '923127493393').split(',').map(v => v.trim()).filter(Boolean),
    get ownerNumber() { return this.ownerNumbers[0] || ''; },
    author:       'AQEELKING',
    packname:     process.env.PACKNAME      || 'AQEELKING',
    description:  'High performance multi-device WhatsApp bot',
    version:      '6.0.0',
    prefixes: _prefixes,
    prefix:   _prefixes[0],
    commandMode:  process.env.COMMAND_MODE  || 'public',
    timeZone:     process.env.TIMEZONE      || 'Asia/Karachi',
    channelLink:  process.env.WHATSAPP_CHANNEL_URL || 'https://whatsapp.com/channel/0029Vb6n6NPGOj9mT6c7MS27',
    updateZipUrl: 'https://github.com/AloneKing/AQEELKING',
    ytChannel:    '@rizohacker',
    telegramToken:   process.env.TELEGRAM_TOKEN || '',
    telegramOwnerId: process.env.TELEGRAM_OWNER_ID || '',
    telegramForceJoin: String(process.env.TELEGRAM_FORCE_JOIN || 'false').toLowerCase() === 'true',
    telegramChannel1: {
        id: process.env.TELEGRAM_CHANNEL_1_ID || '',
        username: process.env.TELEGRAM_CHANNEL_1_USERNAME || '',
        link: process.env.TELEGRAM_CHANNEL_1_LINK || ''
    },
    telegramChannel2: {
        id: process.env.TELEGRAM_CHANNEL_2_ID || '',
        username: process.env.TELEGRAM_CHANNEL_2_USERNAME || 'https://whatsapp.com/channel/0029Vb6n6NPGOj9mT6c7MS27',
        link: process.env.TELEGRAM_CHANNEL_2_LINK || 'https://whatsapp.com/channel/0029Vb6n6NPGOj9mT6c7MS27'
    },
    developerContactUrl: process.env.DEVELOPER_CONTACT_URL || '92312749393 https://whatsapp.com/channel/0029Vb6n6NPGOj9mT6c7MS27',
    port:                Number(process.env.PORT)               || 5000,
    maxStoreMessages:    Number(process.env.MAX_STORE_MESSAGES) || 20,
    tempCleanupInterval: Number(process.env.CLEANUP_INTERVAL)   || 3600000,
    storeWriteInterval:  Number(process.env.STORE_WRITE_INTERVAL) || 10000,
    giphyApiKey: process.env.GIPHY_API_KEY || '',
    removeBgKey: process.env.REMOVEBG_KEY  || '',
    warnCount: 3,
    APIs: {
        xteam:'https://api.xteam.xyz', dzx:'https://api.dhamzxploit.my.id',
        lol:'https://api.lolhuman.xyz', violetics:'https://violetics.pw',
        neoxr:'https://api.neoxr.my.id', zenzapis:'https://zenzapis.xyz',
        akuari:'https://api.akuari.my.id', akuari2:'https://apimu.my.id',
        nrtm:'https://fg-nrtm.ddns.net', fgmods:'https://api-fgmods.ddns.net'
    },
    APIKeys: {
        'https://api.xteam.xyz': process.env.XTEAM_KEY || '',
        'https://api.lolhuman.xyz': process.env.LOLHUMAN_KEY || '',
        'https://api.neoxr.my.id':  process.env.NEOXR_KEY    || 'yourkey',
        'https://violetics.pw': process.env.VIOLETICS_KEY || '',
        'https://zenzapis.xyz': process.env.ZENZAPIS_KEY || 'yourkey',
        'https://api-fgmods.ddns.net': process.env.FGMODS_KEY || ''
    }
};
export default config;
