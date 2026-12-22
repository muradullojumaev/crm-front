import {createI18n} from "vue-i18n";
import uz from './uz.json'
import en from './en.json'
import ru from './ru.json'

export default createI18n({
    allowCompositation: true,
    legacy: false,
    locale: 'uz',
    fallbackLocale: 'en',
    messages: {uz, en, ru}

})