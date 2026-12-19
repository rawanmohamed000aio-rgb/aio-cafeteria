/* Seed data — the same 33 items, 7 categories and weekly plan as the design. */
const CATS=[
 {id:'sandwiches',name:'السندوتشات',icon:'sand'},
 {id:'meals',name:'الوجبات',icon:'tray'},
 {id:'main',name:'الأطباق الرئيسية',icon:'utensils'},
 {id:'salads',name:'السلطات',icon:'salad'},
 {id:'appetizers',name:'المقبلات',icon:'bowl'},
 {id:'drinks',name:'المشروبات',icon:'drink'},
 {id:'desserts',name:'الحلويات',icon:'cake'},
];

const SEED_ITEMS=[
 {id:'i01',name:'سندوتش شاورما دجاج',desc:'شاورما دجاج متبلة مع صوص الثوم والبطاطس المحمرة',price:55,cat:'sandwiches',img:'shawarma',active:true,tag:'الأكثر طلباً'},
 {id:'i02',name:'سندوتش دجاج مشوي',desc:'صدور دجاج مشوية مع خس وطماطم وصوص خاص في خبز طازج',price:50,cat:'sandwiches',img:'club',active:true},
 {id:'i03',name:'سندوتش برجر لحم',desc:'قطعة لحم مشوية مع جبنة شيدر ومخلل وصوص الكاتشب',price:65,cat:'sandwiches',img:'burger',active:true},
 {id:'i04',name:'سندوتش دجاج كريسبي',desc:'دجاج مقرمش بالتوابل مع خضار طازج وصوص حار خفيف',price:58,cat:'sandwiches',img:'wrap',active:true},
 {id:'i05',name:'وجبة دجاج مشوي مع أرز',desc:'نصف دجاجة مشوية مع أرز بالشعرية وسلطة وشوربة',price:85,cat:'meals',img:'rice_chicken',active:true,tag:'توصية الشيف'},
 {id:'i06',name:'وجبة مكرونة بشاميل',desc:'مكرونة بالبشاميل مع لحم مفروم وجبنة موتزاريلا',price:70,cat:'meals',img:'pasta_bechamel',active:true},
 {id:'i07',name:'وجبة لحم مشوي مع أرز',desc:'قطع لحم مشوية مع أرز بسمتي وخضار سوتيه',price:95,cat:'meals',img:'meat_rice',active:true},
 {id:'i08',name:'وجبة سمك مشوي مع أرز',desc:'فيليه سمك مشوي بالليمون مع أرز أبيض وسلطة خضراء',price:90,cat:'meals',img:'fish',active:true},
 {id:'i09',name:'وجبة برجر مع بطاطس',desc:'برجر لحم مع بطاطس مقلية وصوص وباربكيو',price:75,cat:'meals',img:'burger_fries',active:true},
 {id:'i10',name:'وجبة دجاج مقرمش',desc:'قطع دجاج مقرمشة مع بطاطس وصوص مايونيز بالثوم',price:80,cat:'meals',img:'fried_chicken',active:true},
 {id:'i11',name:'دجاج مشوي بالأعشاب',desc:'دجاج متبل بالأعشاب الطازجة مع الأرز البسمتي وخضار مشوية',price:85,cat:'main',img:'roast_chicken',active:true,tag:'طبق اليوم'},
 {id:'i12',name:'مكرونة بالجمبري',desc:'مكرونة بصوص الطماطم والكريمة مع جمبري سوتيه',price:95,cat:'main',img:'shrimp_pasta',active:true},
 {id:'i13',name:'ستيك لحم مشوي',desc:'ستيك لحم بقري مشوي مع صوص الفلفل وسلطة جانبية',price:120,cat:'main',img:'steak',active:true},
 {id:'i14',name:'سباجيتي بصوص الطماطم',desc:'سباجيتي إيطالي بصوص طماطم طازج وبارميزان',price:65,cat:'main',img:'spaghetti',active:true},
 {id:'i15',name:'سلطة خضراء',desc:'خس وطماطم وخيار مع صوص الليمون والزيت',price:32,cat:'salads',img:'salad_green',active:true},
 {id:'i16',name:'سلطة سيزر',desc:'خس روماني مع دجاج مشوي وبارميزان وخبز محمص',price:38,cat:'salads',img:'caesar',active:true},
 {id:'i17',name:'سلطة كينوا بالخضار',desc:'كينوا مع فلفل ألوان وذرة وحمص وصوص الليمون',price:40,cat:'salads',img:'quinoa',active:true},
 {id:'i18',name:'سلطة طماطم بالموتزاريلا',desc:'طماطم طازجة مع موتزاريلا وريحان وزيت زيتون',price:36,cat:'salads',img:'caprese',active:true},
 {id:'i19',name:'سلطة مشكلة',desc:'تشكيلة خضار طازجة مع صوص الرانش',price:35,cat:'salads',img:'salad_mix',active:true},
 {id:'i20',name:'بطاطس مقلية',desc:'بطاطس مقلية ذهبية مقرمشة مع كاتشب',price:25,cat:'appetizers',img:'fries',active:true},
 {id:'i21',name:'حلقات بصل مقرمشة',desc:'حلقات بصل مقرمشة مع صوص الرانش',price:28,cat:'appetizers',img:'onion_rings',active:true},
 {id:'i22',name:'فلافل بالطحينة',desc:'أقراص فلافل طازجة مع صوص الطحينة والخضار',price:22,cat:'appetizers',img:'falafel',active:true},
 {id:'i23',name:'شوربة طماطم',desc:'شوربة طماطم بالكريمة والريحان الطازج',price:20,cat:'appetizers',img:'soup',active:true},
 {id:'i24',name:'عصير برتقال طازج',desc:'عصير برتقال طبيعي 100% بدون سكر مضاف',price:25,cat:'drinks',img:'orange_juice',active:true},
 {id:'i25',name:'عصير مانجو',desc:'عصير مانجو طبيعي مثلج',price:28,cat:'drinks',img:'mango_juice',active:true},
 {id:'i26',name:'مياه معدنية',desc:'زجاجة مياه معدنية ٦٠٠ مل',price:8,cat:'drinks',img:'water',active:true},
 {id:'i27',name:'قهوة تركي',desc:'قهوة تركي على الطريقة المصرية',price:15,cat:'drinks',img:'coffee',active:true},
 {id:'i28',name:'آيس كوفي',desc:'قهوة مثلجة بالحليب والكراميل',price:30,cat:'drinks',img:'iced_coffee',active:true},
 {id:'i29',name:'عصير فراولة',desc:'عصير فراولة طازج مثلج',price:28,cat:'drinks',img:'red_juice',active:true},
 {id:'i30',name:'تشيز كيك',desc:'قطعة تشيز كيك بصوص التوت الطازج',price:35,cat:'desserts',img:'cheesecake',active:true},
 {id:'i31',name:'براوني بالشوكولاتة',desc:'براوني شوكولاتة غني مع صوص شوكولاتة دافئ',price:30,cat:'desserts',img:'brownie',active:true},
 {id:'i32',name:'كيك بالكريمة',desc:'قطعة كيك إسفنجي بالكريمة والفواكه',price:28,cat:'desserts',img:'cream_cake',active:true},
 {id:'i33',name:'كيك شوكولاتة',desc:'طبقات كيك شوكولاتة مع كريمة الكاكاو',price:32,cat:'desserts',img:'choc_cake',active:true},
];

const SEED_WEEKLY=[
 {day:'الأحد',itemId:'i05',main:'دجاج مشوي مع أرز بالشعرية',img:'rice_chicken',sides:['شوربة خضار','سلطة خضراء','أرز بالشعرية','مشروب غازي أو عصير']},
 {day:'الاثنين',itemId:'i06',main:'مكرونة بشاميل مع سلطة خضراء',img:'pasta_bechamel',sides:['شوربة طماطم','سلطة خضراء','خبز طازج','مشروب غازي أو عصير']},
 {day:'الثلاثاء',itemId:'i07',main:'كفتة مشوية مع أرز أبيض',img:'meat_rice',sides:['شوربة طماطم','سلطة خضراء','أرز أبيض','مشروب غازي أو عصير']},
 {day:'الأربعاء',itemId:'i08',main:'سمك مشوي مع أرز وسلطة',img:'fish',sides:['شوربة عدس','سلطة خضراء','أرز بسمتي','مشروب غازي أو عصير']},
 {day:'الخميس',itemId:'i11',main:'دجاج مشوي بالأعشاب مع خضار',img:'roast_chicken',sides:['شوربة خضار','سلطة خضراء','أرز بسمتي','مشروب غازي أو عصير']},
];

const SEED={
 v:1,
 settings:{
  brandAr:'كافتيريا الشركة العربية العالمية للبصريات',brandEn:'AIO Cafeteria',
  tagline:'Good Food • Better Mood',
  hours:'7:30 ص – 8:00 م',breakfast:'7:30 ص – 8:00 ص',lunch:'12:40 م – 1:20 م',
  phone:'+20 1234 5678',email:'cafeteria@aio.com',
  address:'الشركة العربية العالمية للبصريات – مبنى الإدارة',
  instapay:'cafeteria@instapay',wallet:'0100 000 0000',
  siteUrl:'https://cafeteria.aio-egypt.com',
  adminUser:'admin',adminPass:'admin123'
 },
 items:SEED_ITEMS,
 weekly:SEED_WEEKLY,
 today:{itemId:'i11',title:'دجاج مشوي بالأعشاب',desc:'دجاج طري متبل بالأعشاب الطازجة مع الأرز البسمتي وخضار مشوية، بمذاق لا يُقاوم.',price:85,img:'roast_chicken',day:''},
 orders:[],
 poll:{options:['i05','i06','i11','i20','i24','i16'],votes:{},suggestions:[]}
};

module.exports={CATS,SEED_ITEMS,SEED_WEEKLY,SEED};
