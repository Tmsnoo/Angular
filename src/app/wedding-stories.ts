export interface WeddingStory {
  readonly slug: string;
  readonly name: string;
  readonly number: string;
  readonly coverImage: string;
  readonly sourceUrl: string;
  readonly images: readonly string[];
  readonly caption?: string;
  readonly videoEmbedUrl?: string;
}

export const weddingStories: readonly WeddingStory[] = [
  {
    slug: 'sesja-slubna',
    caption: 'Sesja fotograficzna',
    name: 'Sesja ślubna',
    number: '01',
    coverImage: 'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/29b193d6-f35e-4235-aa92-7d24d2816b32_rwc_0x221x1479x1156x32.jpg?h=a300bcd9609cc27353dd239ced3593f7',
    sourceUrl: 'https://mateuszczech.com/zbior',
    images: [
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/b36cc645-6544-444f-8603-b13adc39be54_rw_1920.jpg?h=ba4f16c29291ee6e2de61bf58860de78',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/b12170ee-0e0c-4e30-9370-02bc563e9f83_rw_1920.jpg?h=bf7adf0deb9076858020276c708c7992',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/b7ed761d-0277-4056-9f3c-43e29964b5fd_rw_1920.jpg?h=0ad0e34e6a7c00d138f2e4c8ccf2327f',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/c88b6c9c-a638-4e24-9987-a0fbc8fa55bf_rw_1920.jpg?h=3566ef455b3b2ce47ed3752feea6d4b4',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/fcb404ed-e3b4-472d-b659-62a75920b575_rw_1920.jpg?h=c3724ca0d21532228f78d71eba6252fe',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/005a4117-634b-4b7f-89a7-5e4fb5a752f7_rw_1920.jpg?h=39ce036b072a4caac4ac0d356e9007d6',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/19162052-afab-4861-9e8f-7e13bebe2e59_rw_1920.jpg?h=ee79d2434c0b927edbbc11f5e69fadfd',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/ad223082-2e7e-4db3-9944-3c091c72194e_rw_1920.jpg?h=e1ebb1d1156874c2a81b9cb6b9313f1d',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/05c47d7d-d4b3-41ee-b92d-d956eb79e0ca_rw_1920.jpg?h=62e0a2ec205a0c0dd468f60f80d0ce57',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/125c9c94-669a-46cc-aea9-68183fc2a924_rw_1920.jpg?h=1453e4bdb6af08c95ccffbd1ca4dd9c2',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/d133c2e1-a2a6-4654-9439-fb124f05bbd0_rw_1920.jpg?h=170284ce83938d8b0d85062017b6b2ee',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/6157f36e-6fcd-4c9d-a218-0a4c61186102_rw_1920.jpg?h=8b42e582d16d6c666a57b4a0b2c4003b',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/46071ffc-1169-40ec-a555-7e17843e3fc7_rw_1920.jpg?h=de7e53bff2f2ae33680dc89e3d9d3a22',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/9f2f5c0f-2a66-4730-977e-ca6b1c6cd0ef_rw_1920.jpg?h=7198a012bde453a1bc4211c2eedbb185',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/60772c11-4b5a-42d2-8d24-7718f495ca65_rw_1920.jpg?h=e358262b509e92b3815c6abf4e5e6b6d',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/4a70b82f-6c90-4b51-817f-d9e0f1c9625b_rw_1920.jpg?h=e0e8e6575f9e6f75a5122ba0bafe871e',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/9324a070-e321-4a17-b250-828a10073a1c_rw_1920.jpg?h=bd2000c4f936e75cce64138c1cc732d8',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/4ecf7c39-927e-4b44-935b-0bf11995405c_rw_1920.jpg?h=ee869a8ec88efd7a19287558cb81b680',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/79ac8d4e-d620-451f-b327-49c7baf4b8da_rw_1920.jpg?h=72fe994351aa5a536c255cfa0982fcb0',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/828cdd97-ec35-4444-a517-f1a8e428abed_rw_1920.jpg?h=4a138f047b08cdf1c0760b5e1488568f',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/e5d8c48b-48d9-4875-b778-7769b60a053a_rw_1920.jpg?h=a82c33d43641a8179dfd5b814f883799',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/22be0ad5-31ce-4a44-9af7-b256a2ea3fef_rw_1920.jpg?h=0f5c9161bc263dd15a182e4752b5e06f',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/8ac166ee-6563-4c58-b7b3-0deba33851b8_rw_1920.jpg?h=c5e5429163c9fa1eef73690f81eacf05',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/0cfc6b87-b691-46af-84b6-0771f2f94c08_rw_1920.jpg?h=cdcabe08a03e20e12838c4eee8b5b441',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/cf24cbd9-90da-4db8-8a05-2e00eb9159db_rw_1920.jpg?h=5774d331a2c8557986b0bef02a15fda4'
    ]
  },
  {
    slug: 'sesja-rodzinna',
    caption: 'Sesja fotograficzna',
    name: 'Sesja rodzinna',
    number: '02',
    coverImage: 'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/fdc63246-eb4c-4acb-b6ba-aa46d244286f_rwc_250x583x1126x880x32.jpg?h=239c8fe46dcbfeaeee8e1a51c4f03c49',
    sourceUrl: 'https://mateuszczech.com/family',
    images: [
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/c55b43d0-9772-4e4e-88a1-8d3f95719a26_rw_1200.jpg?h=c069e912d0522fd4367d18b5754ea389',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/d64ae5ec-2956-4aad-9eb3-3d3afdcf18bf_rw_1920.jpg?h=f7e8551067107db47a4042df33eeb585',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/ccaabd0a-980b-4406-9bc0-41508c2e6371_rw_1920.jpg?h=4d556d89184c0bf823faa07c34001ba1',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/3740d375-4d8d-4050-84bd-03ec8840ea84_rw_1920.jpg?h=e5da0bf56a65a282d7300fe9d37c7abb',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/1fd413ca-2145-4277-9ddb-81b8cca5e77e_rw_1920.jpg?h=72aeb6da50ce10ba97ed87b77c846601',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/4e663bd4-af33-49a2-89aa-9ee7e1537ed6_rw_3840.jpg?h=76cea607227fba1b685659ec62bcf781',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/a9c07c7d-9f30-495f-b04c-6a9a8eb2c2e8_rw_1200.JPG?h=d871a553428bfb78a0bcf8fd83cb913d',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/8018d2d9-ebfc-404e-8899-1a321798ef5a_rw_1920.jpg?h=9e697b65454b56ca6214c8df589677c5',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/b0318699-de92-4655-ad8b-f9dfd2934234_rw_1920.jpg?h=c496ec397cb65b716944f48f6c0677db',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/9546cb0d-3b05-4fcc-92f1-e87e04807784_rw_1920.jpg?h=34cf81d774bd613c51b204d5ddc92a6d',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/c20f1643-91c5-4514-9e51-5fbb53641a15_rw_3840.jpg?h=adaf331c953fc503606a3ce604307135',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/27b8a318-6fa7-4e09-88f7-a4f15120ae3e_rw_1920.jpg?h=33643fdd623322ceaad4d40418059b32',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/d6e00058-d669-4085-bf20-fd97f2d672e4_rw_3840.jpg?h=0b1e824dfa3512ab310f5449324ed4da',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/8ba66afa-969b-476d-8eb3-fec530a83753_rw_1920.jpg?h=f9bc8f7f1993d50fe233c6464715f35c',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/5641f59b-7590-4416-83db-e230a3d23785_rw_3840.jpg?h=5a259d647b47c412d9854751eff6c94e'
    ]
  },
  {
    slug: 'sesja-narzeczenska',
    caption: 'Sesja fotograficzna',
    name: 'Sesja narzeczeńska',
    number: '03',
    coverImage: 'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/1b640af6-8f1f-479e-93a0-0c85486d4729_rwc_31x0x863x675x32.jpg?h=bb564dd48159486d619414dfaefd4910',
    sourceUrl: 'https://mateuszczech.com/sesja-narzeczenska',
    images: [
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/b2f13580-a8fd-4a90-bafc-2267cf0a9a78_rw_1200.jpg?h=3b1c7d5b961ec532a63e12f5b2e76e64',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/f680404f-7c1a-4de6-9902-2a56910333fc_rw_1200.jpg?h=61c0d96987224d9b30aa695b0e4fb1ef',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/64014ea7-0b55-4f53-a572-2809bb02bb18_rw_1200.jpg?h=173778ad41618073ec1c9368aa8c6b1f',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/fc044c9b-f033-4f5c-8d85-ddae0863d5b6_rw_1200.jpg?h=087e845415e7f107c281a88cf18b86f8',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/9b462e25-b68e-41c0-8141-0fbe8826760d_rw_1200.jpg?h=86f0c12aa2df9adaf263366635e6e357',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/dfdd6085-f6b8-4d99-a6b4-b9e756518420_rw_1200.jpg?h=52fa0abc8946893cd8e4fbc72814cd1f',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/ec1e5f10-5d2d-46e1-a3f0-bfe7bce20b07_rw_1200.jpg?h=c3cf90a26d5cf88909f72fa9879bfd2c',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/41a88a6d-a7a6-483d-b164-2d9934906fee_rw_1200.jpg?h=7e2f4aaaf7fd0ed2c527b8eddbbc7b66',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/2444510f-1ac9-4424-a1cf-4513b0265ed1_rw_1200.jpg?h=2031e66f5a4c1f69a34641c765b64893',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/5c7f525f-3f7d-4eb8-b0a0-b30044ad2f32_rw_1200.jpg?h=ec847dcbfa845569d4b630c3b24ca873',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/43c82781-e5b1-4e3c-983f-aec260b99f22_rw_1200.jpg?h=700404a794f80239891d787f7a700b5e'
    ]
  },
  {
    slug: 'martyna-i-jakub',
    name: 'Martyna i Jakub',
    number: '04',
    coverImage: 'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/74c2ba19-0192-40e3-9f8c-5407200f788e_rw_1920.jpg?h=89152f97bc7809401e6fbf99c04eea23',
    sourceUrl: 'https://mateuszczech.com/martyna-i-jakub',
    images: [
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/74c2ba19-0192-40e3-9f8c-5407200f788e_rw_1920.jpg?h=89152f97bc7809401e6fbf99c04eea23',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/58fd8daa-9d32-48a8-8076-25db1c536047_rw_1920.jpg?h=cd6da7a5308685b4675f2656fa35b65e',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/3427ee5c-17ea-4296-9172-89fe745ac825_rw_1920.jpg?h=890b7932c0443964bc1ef6f9c42c58fb',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/6901d26f-d02b-4cc4-878a-972ba9b10abe_rw_1920.jpg?h=1fea86d7863c4c800d27df5d94a44e8f',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/6be1a577-ec9b-4b05-ac2a-6d771f655ba5_rw_1920.jpg?h=4d44b12683661e1a3c15a12f64b350a2'
    ]
  },
  {
    slug: 'alicja-i-patryk',
    name: 'Alicja i Patryk',
    number: '05',
    coverImage: 'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/2ac70de0-2ab1-4cde-92a4-4cc3bfd3c15a_rw_1920.jpg?h=37f0b20aa0edc1da8891e48e93f10960',
    sourceUrl: 'https://mateuszczech.com/alicja-i-patryk',
    images: [
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/2ac70de0-2ab1-4cde-92a4-4cc3bfd3c15a_rw_1920.jpg?h=37f0b20aa0edc1da8891e48e93f10960',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/fd988471-ad3b-495f-b5a0-960a6c96db25_rw_1920.jpg?h=91ade78c87910e8a991bcdb52fcac467',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/a685c31c-4ca0-4730-a609-189809cc9ab1_rw_1920.jpg?h=e8b767c1500dce280375d0f2035b34bb',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/782cdefa-df5d-47c1-86c9-8d8efa003048_rw_1920.jpg?h=de8e188cc4e049dc88c7f42d17ce9fcd'
    ]
  },
  {
    slug: 'dominika-i-mateusz',
    name: 'Dominika i Mateusz',
    number: '06',
    coverImage: 'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/5e508492-4845-422b-9e49-d4b5d405d053_rw_1920.jpg?h=9576de9815b00b082fcc12d03a2d99f7',
    sourceUrl: 'https://mateuszczech.com/dominika-i-mateusz',
    images: [
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/5e508492-4845-422b-9e49-d4b5d405d053_rw_1920.jpg?h=9576de9815b00b082fcc12d03a2d99f7',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/9633c5ff-5c51-4258-b8d2-32cbfdb05c68_rw_1920.jpg?h=52d99fab553a10cdd3b5e4667824b935',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/ae1088de-8d1f-4577-9795-14125257081b_rw_1920.jpg?h=16717425347bc516d05a2524cfe8d99e'
    ]
  },
  {
    slug: 'natalia-i-rafal',
    name: 'Natalia i Rafał',
    number: '07',
    coverImage: 'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/998a9f92-e3a2-40a7-8893-205531797506_rw_1920.jpg?h=4ed2568fad7e5c2413f17ff2cf169a7c',
    sourceUrl: 'https://mateuszczech.com/natalia-i-rafal',
    images: [
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/998a9f92-e3a2-40a7-8893-205531797506_rw_1920.jpg?h=4ed2568fad7e5c2413f17ff2cf169a7c',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/03f371da-160f-4497-af0a-6279abb9c3fd_rw_1920.jpg?h=3eda9e29e42f84af1da6fedf6e782c79',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/d74203ec-ac90-4297-966d-e7498e9bf590_rw_1920.jpg?h=318ab989ba6978ffc238b17ddc698f56',
      'https://cdn.myportfolio.com/1ae1782f-bf75-40a2-a983-b0b5ac077fec/78f7694f-bf2d-4762-9a36-9be271bdf97e_rw_1920.jpg?h=7de65792b35beda41fb4a8ebfd2c05b5'
    ]
  }
];
